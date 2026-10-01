/**
 * Auth0 Forms custom field component: sends the user to a session-transfer
 * login URL — meant for the last step of a Flow, once an earlier step has
 * produced a `session_transfer_token` (e.g. via Auth0 Session Delegation /
 * Custom Token Exchange) and stashed it in a shared variable for this
 * component to read.
 *
 * Builds the URL by substituting `{token}` into `urlTemplate`:
 *   https://maison.westondemos.co.uk/auth/login?session_transfer_token={token}
 *
 * Can either navigate the current tab away, or open the URL in a new
 * window/tab (see `openInNewWindow` below) — e.g. so an admin keeps their
 * own Form/session open in the original tab while the impersonated session
 * opens alongside it.
 *
 * There is nothing for getValue() to usefully return in the same-tab case,
 * since the page navigates away before Forms would ever call it again. In
 * the new-window case the Form stays put, so getValue() just reports
 * whether the window opened or was blocked.
 *
 * Paste this into a Form's Custom Field > Source code editor.
 * See README.md in this folder for Params / JSON Schema / CSS to pair with it.
 */
function AuthorizeRedirect(context) {
  const DEFAULT_URL_TEMPLATE =
    "https://maison.westondemos.co.uk/auth/login?session_transfer_token={token}";
  const DEFAULT_DELAY_MS = 0;
  const DEFAULT_MESSAGE = "Redirecting…";
  const DEFAULT_BLOCKED_MESSAGE =
    "Your browser blocked the popup. Click below to continue.";
  const DEFAULT_LINK_LABEL = "Continue";

  let urlTemplate = DEFAULT_URL_TEMPLATE;
  let token = "";
  let autoStart = true;
  let openInNewWindow = false;
  let delayMs = DEFAULT_DELAY_MS;
  let message = DEFAULT_MESSAGE;
  let blockedMessage = DEFAULT_BLOCKED_MESSAGE;
  let linkLabel = DEFAULT_LINK_LABEL;

  let started = false;
  let errorMessage = null;
  let opened = false;
  let blocked = false;
  let targetUrl = "";

  const root = document.createElement("div");
  root.classList.add("af-authorize-redirect");

  const statusText = document.createElement("span");
  statusText.classList.add("af-authorize-redirect-status-text");

  const fallbackLink = document.createElement("a");
  fallbackLink.classList.add("af-authorize-redirect-link");
  fallbackLink.target = "_blank";
  fallbackLink.rel = "noopener";
  fallbackLink.hidden = true;

  root.appendChild(statusText);
  root.appendChild(fallbackLink);

  function render() {
    statusText.textContent = errorMessage || (blocked ? blockedMessage : message);
    root.classList.toggle("af-authorize-redirect--error", Boolean(errorMessage));
    root.classList.toggle("af-authorize-redirect--blocked-popup", blocked);
    fallbackLink.hidden = !blocked;
    fallbackLink.href = targetUrl;
    fallbackLink.textContent = linkLabel;
  }

  function buildUrl() {
    // Only {token} is substituted — this is a fixed destination URL, not an /authorize
    // call this component assembles piece-by-piece, so there's nothing else to fill in.
    return urlTemplate.replace("{token}", encodeURIComponent(token));
  }

  function redirectNow() {
    if (!token) {
      errorMessage = "Missing token param — cannot redirect.";
      console.error("[AuthorizeRedirect]", errorMessage);
      render();
      return;
    }
    targetUrl = buildUrl();
    console.log("[AuthorizeRedirect] redirecting to:", targetUrl, { openInNewWindow });

    if (!openInNewWindow) {
      render();
      window.location.assign(targetUrl);
      return;
    }

    // window.open() from inside an auto-started mount() (no direct click/keypress on the
    // call stack) is exactly the pattern most browsers' popup blockers exist to stop — it
    // can silently return null instead of opening anything. The fallback link below is
    // what actually recovers from that: it's a real user-initiated click, which is never
    // blocked, so this field always ends in something clickable even in the worst case.
    const win = window.open(targetUrl, "_blank", "noopener");
    opened = Boolean(win);
    blocked = !opened;
    if (blocked) {
      console.warn("[AuthorizeRedirect] window.open() was blocked by the browser.");
    }
    render();
  }

  function start() {
    if (started) return;
    started = true;
    if (delayMs > 0) {
      setTimeout(redirectNow, delayMs);
    } else {
      redirectNow();
    }
  }

  function mount() {
    const config = context.custom.getParams() || {};
    urlTemplate = (config.urlTemplate || DEFAULT_URL_TEMPLATE).trim();
    token = (config.token || "").trim();
    autoStart = config.autoStart !== false && config.autoStart !== "false";
    openInNewWindow = config.openInNewWindow === true || config.openInNewWindow === "true";
    delayMs = Number(config.delayMs) >= 0 ? Number(config.delayMs) : DEFAULT_DELAY_MS;
    message = config.message || DEFAULT_MESSAGE;
    blockedMessage = config.blockedMessage || DEFAULT_BLOCKED_MESSAGE;
    linkLabel = config.linkLabel || DEFAULT_LINK_LABEL;

    render();
    if (autoStart) start();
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
      return { started, opened, blocked, errorMessage };
    },
    block() {
      fallbackLink.classList.add("af-authorize-redirect-link--disabled");
    },
    unblock() {
      fallbackLink.classList.remove("af-authorize-redirect-link--disabled");
    },
  };
}
