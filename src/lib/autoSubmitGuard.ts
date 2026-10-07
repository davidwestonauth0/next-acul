const STORAGE_PREFIX = "acul:auto-submit:";

/**
 * Tracks whether an auto-submit (e.g. for a `login_hint`) has already fired for a given
 * auth transaction, keyed by `transaction.state` — stable across re-renders of the same
 * transaction (including a submission that fails and redisplays the same screen, or the
 * user navigating back to it), but distinct for a genuinely new login attempt. Backed by
 * sessionStorage so it survives a full page reload (the ACUL form submit is a real POST,
 * not a SPA navigation) while still resetting once the tab/session ends.
 */
export function hasAutoSubmitted(screenName: string, transactionState: string): boolean {
  try {
    return sessionStorage.getItem(STORAGE_PREFIX + screenName) === transactionState;
  } catch {
    return false;
  }
}

export function markAutoSubmitted(screenName: string, transactionState: string): void {
  try {
    sessionStorage.setItem(STORAGE_PREFIX + screenName, transactionState);
  } catch {
    // Storage unavailable (e.g. disabled/private browsing) — auto-submit may re-fire on
    // back-navigation in that case, but that's strictly a UX regression, not a hard loop,
    // since each attempt still only submits once per render.
  }
}
