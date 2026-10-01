/**
 * Auth0 Forms custom field component: extracts the current end user's real
 * ID token (and access token, if `audience` is configured, or if using the
 * "id_token token" responseType) via silent authentication — a request to
 * /authorize made from a hidden iframe with `prompt=none`, using
 * `response_mode=web_message` so the result comes back via postMessage
 * instead of a page navigation.
 *
 * Supports two `responseType` params (see mount() below):
 *   - "code" (default) — Authorization Code + PKCE. Tokens are only ever
 *     obtained via a second, direct POST /oauth/token call from this
 *     component to Auth0 — the authorization code itself is short-lived,
 *     single-use, and useless without the matching code_verifier this
 *     component generated and kept in memory, so nothing sensitive appears
 *     in the web_message payload itself.
 *   - "id_token" or "id_token token" — tokens come back directly in the
 *     web_message payload, no second request. Simpler and one round-trip
 *     faster, but only use this if your tenant/client is set up for it
 *     (Grant Types must include "Implicit", which "code" does not need) —
 *     the nonce check below is what stands in for PKCE's replay protection
 *     on this path, since there's no code/verifier pair to rely on instead.
 *
 * Why this exists: Forms' own `context.*` namespace only exposes user
 * *attributes* (context.user.email, etc.) — there is no `{{context.id_token}}`
 * or session/token namespace at all. If a later Flow step needs the current
 * user's actual signed ID token (e.g. as the `actor_token` in an Auth0
 * Session Delegation / Custom Token Exchange call — see
 * https://auth0.com/docs/authenticate/single-sign-on/session-delegation),
 * this is the only way to get one from inside a Form: ask Auth0 for it
 * directly, the same way a SPA would.
 *
 * Why this can work reliably *inside a Form specifically*, when the same
 * pattern is fragile for an ordinary SPA: the Form is itself rendered on the
 * tenant's own domain (or custom domain), so the hidden iframe's request to
 * that same domain's /authorize is same-origin/same-site, not third-party —
 * it isn't subject to Safari ITP or Chrome SameSite cookie blocking the way
 * a cross-site SPA's silent-auth iframe normally is.
 *
 * Prerequisites (Auth0 Dashboard, on the Application used for `clientId`):
 *   - Allowed Callback URLs must include the `redirectUri` param (defaults
 *     to the current page's URL — see mount() below).
 *   - Allowed Web Origins must include that same URL's origin — this is
 *     what authorizes Auth0 to postMessage() back to this window at all.
 *   - Grant Types must include "Authorization Code" (already true for
 *     virtually every application type; this does NOT need "Implicit").
 *
 * This will fail with `login_required` if there's no active Auth0 session
 * for this browser — i.e. it only makes sense on a Form step reached AFTER
 * the user has already authenticated (e.g. a post-login Form), not on a
 * step during signup/login itself where no session exists yet.
 *
 * Paste this into a Form's Custom Field > Source code editor.
 * See README.md in this folder for Params / JSON Schema to pair with it.
 */
function SilentAuthIdToken(context) {
  const DEFAULT_SCOPE = "openid profile email";
  const DEFAULT_TIMEOUT_MS = 8000;
  const MAX_AUTO_RETRIES = 2;

  // Errors where a retry can't possibly help — no session exists, or one exists but
  // needs actual user interaction (consent/redirect rule) that "none" can't satisfy.
  const NON_RETRYABLE_ERRORS = new Set(["login_required", "consent_required", "interaction_required"]);

  let clientId = "";
  let audience = "";
  let scope = DEFAULT_SCOPE;
  let redirectUri = "";
  let domain = "";
  let timeoutMs = DEFAULT_TIMEOUT_MS;
  let autoStart = true;
  let advanceOnSuccess = false;
  let required = false;
  let responseType = "code";

  let status = "idle"; // idle | loading | success | error
  let idToken = null;
  let accessToken = null;
  let claims = null;
  let errorMessage = null;
  let retryCount = 0;

  let iframeEl = null;
  let messageHandler = null;
  let timeoutHandle = null;
  let pendingState = null;
  let pendingVerifier = null;
  let pendingNonce = null;

  // Entirely invisible by design — no status text, no button, nothing rendered. This
  // field only exists to run a side effect (silent auth) and expose its result via
  // getValue()/setValue(); it has no UI for the end user to see or interact with. The
  // root node itself is zero-sized so it can't leave a gap in the form's layout, and the
  // iframe inside it is likewise zero-sized and absolutely positioned for the same reason.
  const root = document.createElement("div");
  root.classList.add("af-silent-auth");
  root.style.width = "0";
  root.style.height = "0";
  root.style.margin = "0";
  root.style.padding = "0";
  root.style.overflow = "hidden";
  root.setAttribute("aria-hidden", "true");

  function base64UrlEncode(bytes) {
    let binary = "";
    const arr = new Uint8Array(bytes);
    for (let i = 0; i < arr.length; i++) binary += String.fromCharCode(arr[i]);
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function randomBytes(length) {
    const arr = new Uint8Array(length);
    crypto.getRandomValues(arr);
    return arr;
  }

  function randomUrlSafeString(byteLength) {
    return base64UrlEncode(randomBytes(byteLength));
  }

  async function sha256(input) {
    const data = new TextEncoder().encode(input);
    const digest = await crypto.subtle.digest("SHA-256", data);
    return base64UrlEncode(digest);
  }

  function decodeJwtClaims(jwt) {
    try {
      const payload = jwt.split(".")[1];
      const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
      const padded = normalized + "===".slice((normalized.length + 3) % 4);
      return JSON.parse(atob(padded));
    } catch {
      return null;
    }
  }

  function setStatus(next, message, retryable) {
    status = next;
    errorMessage = message || null;
    if (next === "error") {
      // The field is invisible and errorMessage previously wasn't exposed anywhere
      // (getValue()/setValue() only returned status/idToken/accessToken/claims), so an
      // error was only ever visible as an opaque status: "error" with no way to see why.
      // This is now surfaced two ways: the console, immediately, and getValue()'s return
      // value (see below), for a Flow step to read without needing devtools at all.
      console.error("[SilentAuthIdToken] error:", message, { retryable, retryCount });
    }
    // retryCount is intentionally NOT reset here. start() itself resets it, but only on a
    // fresh (non-retry) call — see start()'s own comment. Resetting it in this "success"/
    // "loading" branch was the actual bug: every retry's own start() call transitions
    // through "loading" first, which zeroed the counter straight back to 0 before the
    // MAX_AUTO_RETRIES check below ever got a chance to see anything past 1 — turning a
    // capped "retry twice" into an uncapped, continuously-repeating /authorize poll.
    if (next !== "error") return;
    if (retryable && retryCount < MAX_AUTO_RETRIES) {
      // No UI to show a "Retry" affordance on (this field is invisible by design), so a
      // small number of automatic retries stands in for it — covers transient blips
      // (a slow/dropped iframe load, a momentary network error) without ever retrying
      // the errors that mean there's genuinely nothing to retry (see NON_RETRYABLE_ERRORS).
      retryCount += 1;
      setTimeout(() => start(true), 0);
    } else {
      // Either not retryable at all, or retries are exhausted — this is as final as this
      // attempt gets. Push it now via setValue() so a Flow condition/step reading this
      // field's value can see the failure (and errorMessage) without waiting for
      // getValue() to be called at submit/step-advance time.
      pushValue();
    }
  }

  function cleanup() {
    if (timeoutHandle) {
      clearTimeout(timeoutHandle);
      timeoutHandle = null;
    }
    if (messageHandler) {
      window.removeEventListener("message", messageHandler);
      messageHandler = null;
    }
    if (iframeEl) {
      iframeEl.remove();
      iframeEl = null;
    }
  }

  async function exchangeCodeForTokens(code, verifier) {
    const tokenUrl = `https://${domain}/oauth/token`;
    const body = new URLSearchParams({
      grant_type: "authorization_code",
      client_id: clientId,
      code,
      code_verifier: verifier,
      redirect_uri: redirectUri,
    });
    const res = await fetch(tokenUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });
    const text = await res.text();
    let json;
    try {
      json = JSON.parse(text);
    } catch {
      throw new Error(`Token endpoint returned non-JSON response (${res.status}).`);
    }
    if (!res.ok) {
      throw new Error(json.error_description || json.error || `Token exchange failed (${res.status}).`);
    }
    return json;
  }

  function acceptTokensIfValid(rawIdToken, rawAccessToken) {
    const decodedClaims = rawIdToken ? decodeJwtClaims(rawIdToken) : null;
    if (decodedClaims && decodedClaims.nonce && decodedClaims.nonce !== pendingNonce) {
      // This fires if a postMessage from an OLDER attempt's iframe lands after a newer
      // start() call has already overwritten pendingNonce with a fresh value — the token
      // itself may be entirely legitimate, just from a request that's no longer "current"
      // by the time its response arrives. Logging both nonces makes that distinguishable
      // from an actually-forged/replayed token (which would show a nonce that never
      // matches anything this instance generated, not just an *earlier* one of its own).
      console.error("[SilentAuthIdToken] nonce mismatch:", {
        tokenNonce: decodedClaims.nonce,
        expectedNonce: pendingNonce,
      });
      setStatus(
        "error",
        "ID token nonce did not match the request — discarding an untrusted token.",
        false
      );
      return false;
    }
    idToken = rawIdToken || null;
    accessToken = rawAccessToken || null;
    claims = decodedClaims;
    return true;
  }

  async function handleAuthorizationResponse(response) {
    if (response.state !== pendingState) {
      setStatus(
        "error",
        "Silent authentication response did not match the request (state mismatch).",
        false
      );
      return;
    }

    if (response.error) {
      // login_required / consent_required / interaction_required all mean there's no
      // usable existing session to silently re-authenticate — expected if this field
      // is reached before the user has ever actually logged in on this device/browser.
      // Retrying can't change that outcome. Any other error code (rarer, more likely
      // transient on Auth0's side) still gets the normal retry treatment.
      setStatus(
        "error",
        response.error_description ||
          (response.error === "login_required"
            ? "No active session — silent authentication requires the user to already be logged in."
            : response.error),
        !NON_RETRYABLE_ERRORS.has(response.error)
      );
      return;
    }

    // response_type=id_token (or "id_token token") returns tokens directly in the
    // web_message payload — no /oauth/token exchange needed or possible (there's no
    // authorization code, and PKCE doesn't apply to this response type at all).
    if (responseType !== "code") {
      if (!response.id_token) {
        setStatus("error", "Silent authentication response did not include an id_token.", false);
        return;
      }
      if (acceptTokensIfValid(response.id_token, response.access_token)) {
        pushValue();
        setStatus("success");
        if (advanceOnSuccess) context.form.goForward();
      }
      return;
    }

    if (!response.code) {
      setStatus(
        "error",
        "Silent authentication response did not include an authorization code.",
        false
      );
      return;
    }

    try {
      const tokens = await exchangeCodeForTokens(response.code, pendingVerifier);
      if (acceptTokensIfValid(tokens.id_token, tokens.access_token)) {
        pushValue();
        setStatus("success");
        if (advanceOnSuccess) context.form.goForward();
      }
    } catch (err) {
      // A fetch()/HTTP failure talking to /oauth/token — plausibly transient
      // (network blip, momentary 5xx), so this one is retryable.
      setStatus("error", err instanceof Error ? err.message : "Token exchange failed.", true);
    }
  }

  async function start(isRetry) {
    if (!isRetry) retryCount = 0;
    cleanup();
    idToken = null;
    accessToken = null;
    claims = null;
    setStatus("loading");

    if (!clientId || !domain) {
      setStatus(
        "error",
        "Missing clientId/domain param — cannot start silent authentication.",
        false
      );
      return;
    }

    pendingState = randomUrlSafeString(16);
    pendingNonce = randomUrlSafeString(16);
    console.log("[SilentAuthIdToken] starting attempt:", {
      isRetry: Boolean(isRetry),
      retryCount,
      responseType,
      state: pendingState,
      nonce: pendingNonce,
    });

    const authorizeUrl = new URL(`https://${domain}/authorize`);
    authorizeUrl.searchParams.set("client_id", clientId);
    authorizeUrl.searchParams.set("response_type", responseType);
    authorizeUrl.searchParams.set("response_mode", "web_message");
    authorizeUrl.searchParams.set("prompt", "none");
    authorizeUrl.searchParams.set("redirect_uri", redirectUri);
    authorizeUrl.searchParams.set("scope", scope);
    authorizeUrl.searchParams.set("state", pendingState);
    authorizeUrl.searchParams.set("nonce", pendingNonce);
    if (audience) authorizeUrl.searchParams.set("audience", audience);

    if (responseType === "code") {
      // PKCE only applies to the Authorization Code flow — response_type=id_token (or
      // "id_token token") returns tokens directly with no code to exchange, so there's
      // nothing for a code_verifier to protect.
      pendingVerifier = randomUrlSafeString(32);
      const codeChallenge = await sha256(pendingVerifier);
      authorizeUrl.searchParams.set("code_challenge", codeChallenge);
      authorizeUrl.searchParams.set("code_challenge_method", "S256");
    } else {
      pendingVerifier = null;
    }

    messageHandler = (event) => {
      if (event.origin !== `https://${domain}`) {
        // Logged unconditionally (before the filter) so a domain-param mismatch shows up
        // even though the message itself is otherwise discarded silently below.
        console.log("[SilentAuthIdToken] ignoring message from unexpected origin:", {
          actualOrigin: event.origin,
          expectedOrigin: `https://${domain}`,
        });
        return;
      }
      const data = event.data;
      if (!data || data.type !== "authorization_response") return;
      console.log("[SilentAuthIdToken] received authorization_response:", {
        hasIdToken: Boolean(data.response && data.response.id_token),
        hasCode: Boolean(data.response && data.response.code),
        error: data.response && data.response.error,
        responseState: data.response && data.response.state,
        expectedState: pendingState,
      });
      cleanup();
      handleAuthorizationResponse(data.response || {});
    };
    window.addEventListener("message", messageHandler);

    timeoutHandle = setTimeout(() => {
      cleanup();
      setStatus("error", "Timed out waiting for silent authentication.", true);
    }, timeoutMs);

    iframeEl = document.createElement("iframe");
    iframeEl.setAttribute("aria-hidden", "true");
    iframeEl.style.width = "0";
    iframeEl.style.height = "0";
    iframeEl.style.border = "none";
    iframeEl.style.position = "absolute";
    iframeEl.src = authorizeUrl.toString();
    root.appendChild(iframeEl);
  }

  function pushValue() {
    const value = { status, idToken, accessToken, claims, errorMessage };
    if (typeof context.custom?.setValue === "function") {
      try {
        context.custom.setValue(value);
      } catch (err) {
        console.warn("[SilentAuthIdToken] context.custom.setValue failed:", err);
      }
    }
  }

  function mount() {
    const config = context.custom.getParams() || {};
    // Params pasted into the Forms editor can carry trailing whitespace/newlines (e.g. a
    // copy-paste artifact) — trim() every string param so an otherwise-correct value like
    // "login.maison.westondemos.co.uk\n" doesn't silently break exact-match comparisons
    // (the messageHandler's origin check below compares against `https://${domain}`).
    clientId = (config.clientId || "").trim();
    audience = (config.audience || "").trim();
    scope = (config.scope || DEFAULT_SCOPE).trim();
    responseType = (config.responseType || "code").trim();
    domain = (config.domain || window.location.hostname).trim();
    redirectUri = (config.redirectUri || window.location.href).trim();
    timeoutMs = Number(config.timeoutMs) > 0 ? Number(config.timeoutMs) : DEFAULT_TIMEOUT_MS;
    autoStart = config.autoStart !== false && config.autoStart !== "false";
    advanceOnSuccess = config.advanceOnSuccess === true || config.advanceOnSuccess === "true";
    required = config.required === true || config.required === "true";

    // Forms calls update() (which re-runs mount()) when a user revisits the same step —
    // not just once on init(). Without this guard, that second mount() would blindly call
    // start() again, discarding an already-successful token (or an in-flight attempt) and
    // resetting straight back to status "loading" — which is exactly what got captured as
    // this field's value on the next screen when that happened.
    if (autoStart && status !== "success" && status !== "loading") start();
  }

  return {
    init() {
      mount();
      return root;
    },
    update() {
      mount();
    },
    getValue() {
      if (required && status !== "success") {
        throw new Error(errorMessage || "Could not verify your session.");
      }
      return { status, idToken, accessToken, claims, errorMessage };
    },
    // No visible UI to disable/enable, but still tracked in case a future change adds one.
    block() {
      root.classList.add("af-silent-auth--blocked");
    },
    unblock() {
      root.classList.remove("af-silent-auth--blocked");
    },
  };
}
