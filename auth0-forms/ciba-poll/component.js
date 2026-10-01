/**
 * Auth0 Forms custom field component: polls for CIBA (Client-Initiated
 * Backchannel Authentication) approval.
 *
 * The actual CIBA poll request (POST /oauth/token with
 * grant_type=urn:openid:params:grant-type:ciba and auth_req_id) is made by
 * this Step's own Flow — NOT by this component — via a Custom API Request
 * step, because a Custom API Request step is the only place in a Forms Flow
 * that can call /oauth/token with a client_secret at all. While the target
 * user hasn't approved yet, that request comes back as an error response:
 *
 *   { "error": "authorization_pending",
 *     "error_description": "The user has not yet approved the request" }
 *
 * This component's job is everything around that one request: trigger the
 * Flow (context.form.goForward()), read back whatever the Flow wrote to a
 * couple of hidden fields/shared variables describing the outcome, and
 * decide whether to wait 5s and trigger it again, stop with an error, or let
 * the (by-then-successful) advance to the next step proceed.
 *
 * Required Flow wiring on this Step (see README.md for the full writeup):
 *   1. Custom API Request → POST https://{domain}/oauth/token with
 *      grant_type=urn:openid:params:grant-type:ciba, client_id, client_secret,
 *      auth_req_id (from a hidden field set on an earlier step).
 *   2. Store shared variable → write the response's `error` and
 *      `error_description` (blank/absent on success) to two vars, e.g.
 *      vars.ciba_error_code / vars.ciba_error_description — AND echo this
 *      field's own `requestId` value back to a third var, e.g.
 *      vars.ciba_request_id = {{fields.<this field's id>.requestId}}. This
 *      third write is what lets the component tell "the Flow just reported
 *      an outcome for the attempt I triggered" apart from "these vars are
 *      still whatever they were before I triggered anything" — see the
 *      ackId comment on processOutcome() below for why that distinction
 *      matters (skipping it caused a real bug: a still-blank errorCode was
 *      briefly indistinguishable from an actually-empty (== approved) one).
 *   3. On success (no error), also store the token response fields you need
 *      downstream (access_token/id_token) to their own shared variables.
 *   4. Configure this Step so a still-pending response does NOT advance past
 *      it (e.g. only allow the "next step" transition when vars.ciba_error_code
 *      is empty) — this component's own goForward() calls are what re-run
 *      the Flow; whether they result in actually leaving this Step is up to
 *      that Step's own transition/condition config, not this component.
 *
 * Paste this into a Form's Custom Field > Source code editor.
 * See README.md in this folder for Params / JSON Schema / CSS to pair with it.
 */
function CibaPoll(context) {
  const DEFAULT_POLL_INTERVAL_MS = 5000;
  const DEFAULT_SLOW_DOWN_STEP_MS = 5000;
  const DEFAULT_MAX_ATTEMPTS = 36; // ~3 minutes at the default 5s interval
  const DEFAULT_PENDING_CODES = ["authorization_pending"];
  const DEFAULT_SLOW_DOWN_CODES = ["slow_down"];
  const DEFAULT_DENIED_CODES = ["access_denied"];
  const DEFAULT_EXPIRED_CODES = ["expired_token"];

  const DEFAULT_WAITING_MESSAGE = "Waiting for approval on your other device…";
  const DEFAULT_DENIED_MESSAGE = "The request was denied.";
  const DEFAULT_EXPIRED_MESSAGE = "This approval request has expired.";
  const DEFAULT_TIMEOUT_MESSAGE = "Timed out waiting for approval.";
  const DEFAULT_GENERIC_ERROR_MESSAGE = "Something went wrong while checking approval status.";
  const DEFAULT_CHECK_NOW_LABEL = "Check now";

  let errorCodeParamName = "errorCode";
  let errorMessageParamName = "errorMessage";
  let ackIdParamName = "ackId";
  let stallTimeoutMs = 15000;
  // How long to wait, after this field first mounts, before the very first goForward() is
  // allowed to fire. init() runs synchronously as part of Forms committing the transition
  // onto this Step — calling goForward() from inside that same call stack risks the backend
  // still treating the *previous* step as current, which re-runs that step's own next_node
  // Flow instead of this one's. This delay gives the transition a chance to finish settling
  // first; it only applies to the very first attempt, not the ones started by retries.
  let initialDelayMs = 300;
  let pollIntervalMs = DEFAULT_POLL_INTERVAL_MS;
  let slowDownStepMs = DEFAULT_SLOW_DOWN_STEP_MS;
  let maxAttempts = DEFAULT_MAX_ATTEMPTS;
  let pendingCodes = DEFAULT_PENDING_CODES;
  let slowDownCodes = DEFAULT_SLOW_DOWN_CODES;
  let deniedCodes = DEFAULT_DENIED_CODES;
  let expiredCodes = DEFAULT_EXPIRED_CODES;
  let autoStart = true;
  let advanceOnApproval = true;
  let required = true;
  let waitingMessage = DEFAULT_WAITING_MESSAGE;
  let deniedMessage = DEFAULT_DENIED_MESSAGE;
  let expiredMessage = DEFAULT_EXPIRED_MESSAGE;
  let timeoutMessage = DEFAULT_TIMEOUT_MESSAGE;
  let genericErrorMessage = DEFAULT_GENERIC_ERROR_MESSAGE;
  let checkNowLabel = DEFAULT_CHECK_NOW_LABEL;

  let status = "idle"; // idle | waiting | success | error
  let attempts = 0;
  let errorCode = null;
  let errorMessage = null;
  let currentIntervalMs = DEFAULT_POLL_INTERVAL_MS;
  let pollTimer = null;
  let stallTimer = null;
  let started = false;
  let inFlight = false;
  // requestId identifies the attempt currently in flight; the Flow is expected to echo it
  // back (see ackIdParamName below) once it's actually processed that attempt. Without this,
  // a blank errorCode param is ambiguous between "just approved" and "the Flow hasn't run
  // yet for this attempt at all" — which is exactly what caused a spurious instant "approved"
  // before this field's own goForward() had a chance to make the Flow's CIBA call even once.
  let requestId = null;
  let lastProcessedAckId = null;

  const root = document.createElement("div");
  root.classList.add("af-ciba-poll");

  const spinner = document.createElement("span");
  spinner.classList.add("af-ciba-poll-spinner");
  spinner.setAttribute("aria-hidden", "true");

  const statusText = document.createElement("span");
  statusText.classList.add("af-ciba-poll-status-text");

  const checkNowButton = document.createElement("button");
  checkNowButton.type = "button";
  checkNowButton.classList.add("af-ciba-poll-check-now");
  checkNowButton.addEventListener("click", () => {
    clearPollTimer();
    attempt();
  });

  root.appendChild(spinner);
  root.appendChild(statusText);
  root.appendChild(checkNowButton);

  function clearPollTimer() {
    if (pollTimer) {
      clearTimeout(pollTimer);
      pollTimer = null;
    }
  }

  function clearStallTimer() {
    if (stallTimer) {
      clearTimeout(stallTimer);
      stallTimer = null;
    }
  }

  function makeRequestId() {
    if (typeof context.custom?.createUid === "function") {
      try {
        return context.custom.createUid();
      } catch {
        // fall through to the Math.random fallback below
      }
    }
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }

  function render() {
    root.classList.remove(
      "af-ciba-poll--waiting",
      "af-ciba-poll--success",
      "af-ciba-poll--error"
    );
    root.classList.add(`af-ciba-poll--${status}`);
    checkNowButton.hidden = status !== "error";
    checkNowButton.textContent = checkNowLabel;

    if (status === "waiting") {
      statusText.textContent = attempts > 0 ? `${waitingMessage} (attempt ${attempts})` : waitingMessage;
    } else if (status === "success") {
      statusText.textContent = "";
    } else if (status === "error") {
      statusText.textContent = errorMessage || genericErrorMessage;
    } else {
      statusText.textContent = "";
    }
  }

  function pushValue() {
    const value = { status, attempts, errorCode, errorMessage, requestId };
    if (typeof context.custom?.setValue === "function") {
      try {
        context.custom.setValue(value);
      } catch (err) {
        console.warn("[CibaPoll] context.custom.setValue failed:", err);
      }
    }
  }

  function attempt() {
    if (inFlight) {
      // A previous goForward() hasn't reported back yet (via update() re-reading the
      // error params) — firing another one on top of it is what actually corrupted the
      // form session originally (two overlapping continue/validation calls at once).
      console.log("[CibaPoll] attempt already in flight, skipping.");
      return;
    }
    inFlight = true;
    requestId = makeRequestId();
    status = "waiting";
    render();
    console.log("[CibaPoll] triggering flow attempt:", { attempts, requestId });
    pushValue();
    try {
      context.form.goForward();
    } catch (err) {
      inFlight = false;
      console.error("[CibaPoll] goForward() failed:", err);
    }
    // Forms' own update()/getValue() cycle can settle (e.g. field re-validated, no
    // network call actually completed yet) well before the Flow's async Custom API Request
    // step has actually returned — there is no guarantee update() fires again promptly once
    // it genuinely does. If nothing acks this requestId within stallTimeoutMs, treat it the
    // same as a normal pending response and just try again, rather than waiting forever.
    clearStallTimer();
    stallTimer = setTimeout(() => {
      stallTimer = null;
      if (!inFlight) return;
      console.log("[CibaPoll] no ack received in time, retrying:", { requestId });
      inFlight = false;
      attempts += 1;
      if (attempts >= maxAttempts) {
        status = "error";
        errorMessage = timeoutMessage;
        render();
        console.error("[CibaPoll] giving up after max attempts:", { attempts, maxAttempts });
        pushValue();
        return;
      }
      attempt();
    }, stallTimeoutMs);
  }

  function scheduleRetry() {
    clearPollTimer();
    pollTimer = setTimeout(() => {
      pollTimer = null;
      attempt();
    }, currentIntervalMs);
  }

  // Re-reads the Flow's outcome (written to this field's params — see the doc comment at
  // the top of this file for the expected Flow wiring) each time Forms calls update(), and
  // reacts to it. Gated on ackId matching the requestId of the attempt currently in flight —
  // NOT on whether errorCode/errorMessage merely changed — because a blank errorCode is
  // otherwise ambiguous between "the Flow just approved this attempt" and "the Flow hasn't
  // run for this attempt yet, these are just last attempt's leftover (or ever-blank) values."
  // That ambiguity is what caused a real bug: the very first attempt was misread as
  // instantly "approved" before its own goForward() had gotten the Flow to make the CIBA
  // call even once.
  function processOutcome(ackId) {
    if (!started) return; // Nothing attempted yet — wait for the first attempt().
    if (!inFlight) return; // Already handled (e.g. by the stall timeout) or nothing pending.
    if (!ackId || ackId !== requestId) {
      console.log("[CibaPoll] ignoring stale/missing ack:", { ackId, expected: requestId });
      return;
    }
    if (ackId === lastProcessedAckId) return; // Already processed this exact ack once.
    lastProcessedAckId = ackId;

    clearStallTimer();
    inFlight = false;

    if (!errorCode) {
      // The Flow's most recent run reported no error — CIBA was approved.
      clearPollTimer();
      status = "success";
      render();
      console.log("[CibaPoll] approved:", { attempts });
      pushValue();
      if (advanceOnApproval) {
        try {
          context.form.goForward();
        } catch (err) {
          console.error("[CibaPoll] goForward() on approval failed:", err);
        }
      }
      return;
    }

    if (pendingCodes.includes(errorCode) || slowDownCodes.includes(errorCode)) {
      attempts += 1;
      if (slowDownCodes.includes(errorCode)) {
        // Per the CIBA spec, "slow_down" means poll less often from here on,
        // not just once — the increment compounds across occurrences.
        currentIntervalMs += slowDownStepMs;
      }
      if (attempts >= maxAttempts) {
        clearPollTimer();
        status = "error";
        errorMessage = timeoutMessage;
        render();
        console.error("[CibaPoll] giving up after max attempts:", { attempts, maxAttempts });
        pushValue();
        return;
      }
      status = "waiting";
      render();
      console.log("[CibaPoll] still pending, retrying:", {
        attempts,
        errorCode,
        nextRetryMs: currentIntervalMs,
      });
      scheduleRetry();
      return;
    }

    // Any other error code (access_denied, expired_token, or something
    // unrecognized) is treated as final — retrying an identical request
    // can't change a denial or an expired auth_req_id.
    clearPollTimer();
    status = "error";
    if (deniedCodes.includes(errorCode)) {
      errorMessage = deniedMessage;
    } else if (expiredCodes.includes(errorCode)) {
      errorMessage = expiredMessage;
    } else {
      errorMessage = errorMessage || genericErrorMessage;
    }
    render();
    console.error("[CibaPoll] non-retryable error:", { errorCode, errorMessage });
    pushValue();
  }

  function toStringArray(value, fallback) {
    if (Array.isArray(value) && value.length) return value;
    return fallback;
  }

  function mount() {
    const config = context.custom.getParams() || {};
    errorCodeParamName = config.errorCodeParamName || "errorCode";
    errorMessageParamName = config.errorMessageParamName || "errorMessage";
    ackIdParamName = config.ackIdParamName || "ackId";
    stallTimeoutMs = Number(config.stallTimeoutMs) > 0 ? Number(config.stallTimeoutMs) : 15000;
    initialDelayMs = Number(config.initialDelayMs) >= 0 ? Number(config.initialDelayMs) : 300;
    pollIntervalMs = Number(config.pollIntervalMs) > 0 ? Number(config.pollIntervalMs) : DEFAULT_POLL_INTERVAL_MS;
    slowDownStepMs = Number(config.slowDownStepMs) > 0 ? Number(config.slowDownStepMs) : DEFAULT_SLOW_DOWN_STEP_MS;
    maxAttempts = Number(config.maxAttempts) > 0 ? Number(config.maxAttempts) : DEFAULT_MAX_ATTEMPTS;
    pendingCodes = toStringArray(config.pendingCodes, DEFAULT_PENDING_CODES);
    slowDownCodes = toStringArray(config.slowDownCodes, DEFAULT_SLOW_DOWN_CODES);
    deniedCodes = toStringArray(config.deniedCodes, DEFAULT_DENIED_CODES);
    expiredCodes = toStringArray(config.expiredCodes, DEFAULT_EXPIRED_CODES);
    autoStart = config.autoStart !== false && config.autoStart !== "false";
    advanceOnApproval = config.advanceOnApproval !== false && config.advanceOnApproval !== "false";
    required = config.required !== false && config.required !== "false";
    waitingMessage = config.waitingMessage || DEFAULT_WAITING_MESSAGE;
    deniedMessage = config.deniedMessage || DEFAULT_DENIED_MESSAGE;
    expiredMessage = config.expiredMessage || DEFAULT_EXPIRED_MESSAGE;
    timeoutMessage = config.timeoutMessage || DEFAULT_TIMEOUT_MESSAGE;
    genericErrorMessage = config.genericErrorMessage || DEFAULT_GENERIC_ERROR_MESSAGE;
    checkNowLabel = config.checkNowLabel || DEFAULT_CHECK_NOW_LABEL;
    if (currentIntervalMs < pollIntervalMs || !started) currentIntervalMs = pollIntervalMs;

    errorCode = config[errorCodeParamName] || null;
    errorMessage = config[errorMessageParamName] || null;
    const ackId = config[ackIdParamName] || null;

    if (!started) {
      render();
      if (autoStart) {
        started = true;
        // Deliberately deferred rather than calling attempt() synchronously here — see
        // initialDelayMs's declaration comment above for why an immediate goForward()
        // from inside this same mount()/init() call stack is unsafe.
        setTimeout(attempt, initialDelayMs);
      }
      return;
    }

    processOutcome(ackId);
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
      // Only a terminal failure blocks validation. Throwing while "waiting" would block
      // every goForward() this component makes to trigger the polling Flow itself — including
      // the very first one — so the Flow's Custom API Request (the actual CIBA call) would
      // never run at all, and the still-blank errorCode/errorMessage params would then be
      // misread as "approved" on the next update(). "idle" also doesn't throw so the field
      // doesn't start life already invalid before autoStart has even had a chance to run.
      if (required && status === "error") {
        throw new Error(errorMessage || "Approval failed.");
      }
      return { status, attempts, errorCode, errorMessage, requestId };
    },
    block() {
      checkNowButton.disabled = true;
      root.classList.add("af-ciba-poll--blocked");
    },
    unblock() {
      checkNowButton.disabled = false;
      root.classList.remove("af-ciba-poll--blocked");
    },
  };
}
