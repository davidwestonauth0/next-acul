/**
 * Auth0 Forms custom field component: a user-search **results table**
 * (Name / User ID / Connection / Logins / Latest Login), styled to match
 * the Auth0 Dashboard's Users list.
 *
 * This component is a pure renderer — it does NOT call the Management API
 * itself. Custom field source code runs in the end user's browser, so it
 * must never hold Management API credentials. Instead, the results array
 * should be produced server-side (e.g. a Flow step using the native
 * "Auth0 Management API" connector, or an Action) and handed to this field
 * as either:
 *   - a hidden field (JSON-stringified array), configured via
 *     params.resultsField (default: "search_results"), or
 *   - a literal params.results array (handy for previewing in the Forms
 *     editor before wiring up the real data source).
 *
 * Paste this into a Form's Custom Field > Source code editor.
 * See README.md in this folder for Params / JSON Schema / CSS to pair with it.
 */
function UserResultsList(context) {
  const DEFAULT_RESULTS_FIELD = "search_results";
  const DEFAULT_EMPTY_TEXT = "No users found for your search.";
  const DEFAULT_ROW_ACTIONS = [{ label: "View user", action: "view" }];
  const AVATAR_COLORS = [
    "#D97757", "#6366F1", "#0EA5E9", "#10B981", "#8B5CF6",
    "#F59E0B", "#EC4899", "#14B8A6", "#EF4444", "#64748B",
  ];

  let resultsField = DEFAULT_RESULTS_FIELD;
  let selectable = false;
  let advanceOnAction = false;
  let advanceOnSelect = false;
  let rowActions = DEFAULT_ROW_ACTIONS;
  let emptyText = DEFAULT_EMPTY_TEXT;
  let pageSize = 10;

  let allUsers = [];
  let page = 0;
  let sortKey = "last_login";
  let sortDir = "desc";
  let selectedUserId = null;
  let selectedAction = null;
  let selectedUser = null;
  let openMenuId = null;

  // Older/other Forms runtimes may not expose `context.custom.setValue` on every field
  // instance (it threw `TypeError: context.custom.setValue is not a function` here) —
  // call it best-effort so a missing method doesn't crash the click handler. The
  // authoritative value is still tracked locally and returned from getValue(), which the
  // form is documented to call on submit/step-advance regardless of setValue's presence.
  function pushValue(value) {
    if (typeof context.custom?.setValue === "function") {
      try {
        context.custom.setValue(value);
      } catch (err) {
        console.warn("[UserResultsList] context.custom.setValue failed:", err);
      }
    }
  }

  const root = document.createElement("div");
  root.classList.add("af-user-results");

  const table = document.createElement("table");
  table.classList.add("af-user-results-table");
  const thead = document.createElement("thead");
  const tbody = document.createElement("tbody");
  table.appendChild(thead);
  table.appendChild(tbody);

  const emptyState = document.createElement("div");
  emptyState.classList.add("af-user-results-empty");

  const pagerBar = document.createElement("div");
  pagerBar.classList.add("af-user-results-pager");

  root.appendChild(table);
  root.appendChild(emptyState);
  root.appendChild(pagerBar);

  function hashString(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash);
  }

  function initials(user) {
    const source = user.name || user.email || user.user_id || "?";
    const parts = source.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return source.slice(0, 2).toUpperCase();
  }

  function avatarColor(user) {
    const seed = user.user_id || user.email || "seed";
    return AVATAR_COLORS[hashString(seed) % AVATAR_COLORS.length];
  }

  function connectionOf(user) {
    if (user.connection) return user.connection;
    if (Array.isArray(user.identities) && user.identities.length) {
      return user.identities[0].connection || user.identities[0].provider || "—";
    }
    return "—";
  }

  function timeAgo(input) {
    if (!input) return "Never";
    const date = new Date(input);
    if (Number.isNaN(date.getTime())) return "Never";
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    if (seconds < 45) return "a few seconds ago";
    const units = [
      ["year", 31536000],
      ["month", 2592000],
      ["week", 604800],
      ["day", 86400],
      ["hour", 3600],
      ["minute", 60],
    ];
    for (const [name, secondsInUnit] of units) {
      const count = Math.floor(seconds / secondsInUnit);
      if (count >= 1) {
        if (count === 1) return `a ${name} ago`;
        return `${count} ${name}s ago`;
      }
    }
    return "just now";
  }

  function copyIconSvg() {
    return '<svg viewBox="0 0 20 20" width="14" height="14" fill="none"><rect x="7" y="7" width="9" height="9" rx="1.5" stroke="currentColor" stroke-width="1.4"/><path d="M13 7V5.5A1.5 1.5 0 0 0 11.5 4h-7A1.5 1.5 0 0 0 3 5.5v7A1.5 1.5 0 0 0 4.5 14H6" stroke="currentColor" stroke-width="1.4"/></svg>';
  }

  function kebabIconSvg() {
    return '<svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor"><circle cx="10" cy="4.5" r="1.4"/><circle cx="10" cy="10" r="1.4"/><circle cx="10" cy="15.5" r="1.4"/></svg>';
  }

  function sortIconSvg(direction) {
    const rotate = direction === "asc" ? " style=\"transform:rotate(180deg)\"" : "";
    return `<svg viewBox="0 0 20 20" width="12" height="12" fill="none"${rotate}><path d="M5 8l5 5 5-5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  function getSortValue(user, key) {
    if (key === "logins_count") return Number(user.logins_count || 0);
    if (key === "last_login") {
      const t = user.last_login ? new Date(user.last_login).getTime() : 0;
      return Number.isNaN(t) ? 0 : t;
    }
    return "";
  }

  function sortedUsers() {
    const copy = allUsers.slice();
    copy.sort((a, b) => {
      const av = getSortValue(a, sortKey);
      const bv = getSortValue(b, sortKey);
      if (av === bv) return 0;
      const cmp = av > bv ? 1 : -1;
      return sortDir === "asc" ? cmp : -cmp;
    });
    return copy;
  }

  function pageCount() {
    return Math.max(1, Math.ceil(allUsers.length / pageSize));
  }

  // Any ancestor the Forms runtime wraps this field in may itself have `overflow: hidden`
  // (e.g. for step-transition animations) or a small `height`/`max-height`, either of
  // which would clip or crop a dropdown positioned relative to the table cell, regardless
  // of this component's own CSS. To escape that unconditionally, each row's menu is
  // detached to `document.body` — as a fixed-position element with coordinates computed
  // from the trigger button — while open, and moved back into its row (closed) otherwise.
  let openMenuEl = null;
  let openMenuHome = null; // { parent, nextSibling } to restore the menu to on close

  function positionMenu(menu, button) {
    const rect = button.getBoundingClientRect();
    menu.style.visibility = "hidden";
    menu.style.display = "block";
    const menuWidth = menu.offsetWidth || 140;
    menu.style.visibility = "";
    menu.style.top = `${rect.bottom + 4}px`;
    menu.style.left = `${Math.max(8, rect.right - menuWidth)}px`;
  }

  function closeMenus() {
    openMenuId = null;
    if (openMenuEl && openMenuHome) {
      openMenuEl.classList.remove("af-user-results-menu--open");
      openMenuEl.style.top = "";
      openMenuEl.style.left = "";
      openMenuEl.style.display = "";
      openMenuHome.parent.insertBefore(openMenuEl, openMenuHome.nextSibling);
    }
    openMenuEl = null;
    openMenuHome = null;
  }

  document.addEventListener("click", (e) => {
    // The open menu itself lives outside `root` (detached to document.body), so clicks
    // inside it must not be treated as "outside" clicks.
    if (openMenuEl && openMenuEl.contains(e.target)) return;
    if (!root.contains(e.target)) closeMenus();
  });
  window.addEventListener(
    "scroll",
    () => {
      if (openMenuId !== null) closeMenus();
    },
    true
  );
  window.addEventListener("resize", () => {
    if (openMenuId !== null) closeMenus();
  });

  function emitAction(action, user) {
    selectedUserId = user.user_id;
    selectedAction = action;
    selectedUser = user;
    pushValue({ selectedUserId: user.user_id, action, user });
    if (advanceOnAction) {
      context.form.goForward();
    }
  }

  function selectRow(user) {
    if (!selectable) return;
    selectedUserId = user.user_id;
    selectedAction = null;
    selectedUser = user;
    pushValue({ selectedUserId: user.user_id, action: null, user });
    render();
    if (advanceOnSelect) {
      context.form.goForward();
    }
  }

  function buildHeaderCell(label, key) {
    const th = document.createElement("th");
    if (!key) {
      th.textContent = label;
      return th;
    }
    th.classList.add("af-user-results-sortable");
    const button = document.createElement("button");
    button.type = "button";
    button.classList.add("af-user-results-sort-btn");
    button.innerHTML = `<span>${label}</span>`;
    if (sortKey === key) {
      const icon = document.createElement("span");
      icon.classList.add("af-user-results-sort-icon");
      icon.innerHTML = sortIconSvg(sortDir);
      button.appendChild(icon);
    }
    button.addEventListener("click", () => {
      if (sortKey === key) {
        sortDir = sortDir === "asc" ? "desc" : "asc";
      } else {
        sortKey = key;
        sortDir = "desc";
      }
      page = 0;
      render();
    });
    th.appendChild(button);
    return th;
  }

  function buildRow(user) {
    const tr = document.createElement("tr");
    tr.classList.add("af-user-results-row");
    if (selectable) {
      tr.classList.add("af-user-results-row--selectable");
      if (selectedUserId === user.user_id) {
        tr.classList.add("af-user-results-row--selected");
      }
      tr.addEventListener("click", (e) => {
        if (e.target.closest(".af-user-results-copy, .af-user-results-menu-wrap")) return;
        selectRow(user);
      });
    }

    // Name
    const nameTd = document.createElement("td");
    const nameWrap = document.createElement("div");
    nameWrap.classList.add("af-user-results-name-wrap");

    const avatar = document.createElement("div");
    avatar.classList.add("af-user-results-avatar");
    if (user.picture) {
      const img = document.createElement("img");
      img.src = user.picture;
      img.alt = "";
      avatar.appendChild(img);
    } else {
      avatar.style.backgroundColor = avatarColor(user);
      avatar.textContent = initials(user);
    }

    const nameCol = document.createElement("div");
    nameCol.classList.add("af-user-results-name-col");
    const primary = document.createElement("span");
    primary.classList.add("af-user-results-name-primary");
    primary.textContent = user.name || user.email || user.user_id;
    const secondary = document.createElement("span");
    secondary.classList.add("af-user-results-name-secondary");
    secondary.textContent = user.email || "";

    nameCol.appendChild(primary);
    if (user.email) nameCol.appendChild(secondary);
    nameWrap.appendChild(avatar);
    nameWrap.appendChild(nameCol);
    nameTd.appendChild(nameWrap);

    // User ID
    const idTd = document.createElement("td");
    const idWrap = document.createElement("div");
    idWrap.classList.add("af-user-results-id-wrap");
    const idPill = document.createElement("code");
    idPill.classList.add("af-user-results-id-pill");
    idPill.textContent = user.user_id;
    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.classList.add("af-user-results-copy");
    copyBtn.innerHTML = copyIconSvg();
    copyBtn.title = "Copy User ID";
    copyBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (navigator.clipboard) {
        navigator.clipboard.writeText(user.user_id).catch(() => {});
      }
      copyBtn.classList.add("af-user-results-copy--done");
      setTimeout(() => copyBtn.classList.remove("af-user-results-copy--done"), 900);
    });
    idWrap.appendChild(idPill);
    idWrap.appendChild(copyBtn);
    idTd.appendChild(idWrap);

    // Connection
    const connTd = document.createElement("td");
    connTd.textContent = connectionOf(user);

    // Logins
    const loginsTd = document.createElement("td");
    loginsTd.textContent = String(user.logins_count ?? 0);

    // Latest login
    const lastLoginTd = document.createElement("td");
    lastLoginTd.textContent = timeAgo(user.last_login);

    // Row menu
    const menuTd = document.createElement("td");
    menuTd.classList.add("af-user-results-menu-cell");
    if (rowActions.length) {
      const menuWrap = document.createElement("div");
      menuWrap.classList.add("af-user-results-menu-wrap");
      const menuBtn = document.createElement("button");
      menuBtn.type = "button";
      menuBtn.classList.add("af-user-results-menu-btn");
      menuBtn.innerHTML = kebabIconSvg();
      const menu = document.createElement("div");
      menu.classList.add("af-user-results-menu");
      rowActions.forEach((item) => {
        const menuItem = document.createElement("button");
        menuItem.type = "button";
        menuItem.classList.add("af-user-results-menu-item");
        menuItem.textContent = item.label;
        menuItem.addEventListener("click", (e) => {
          e.stopPropagation();
          closeMenus();
          emitAction(item.action, user);
        });
        menu.appendChild(menuItem);
      });
      menuBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = openMenuId === user.user_id;
        closeMenus();
        if (!isOpen) {
          openMenuId = user.user_id;
          openMenuEl = menu;
          openMenuHome = { parent: menuWrap, nextSibling: menu.nextSibling };
          document.body.appendChild(menu);
          menu.classList.add("af-user-results-menu--open");
          positionMenu(menu, menuBtn);
        }
      });
      menuWrap.appendChild(menuBtn);
      menuWrap.appendChild(menu);
      menuTd.appendChild(menuWrap);
    }

    tr.appendChild(nameTd);
    tr.appendChild(idTd);
    tr.appendChild(connTd);
    tr.appendChild(loginsTd);
    tr.appendChild(lastLoginTd);
    tr.appendChild(menuTd);
    return tr;
  }

  function buildPager() {
    pagerBar.innerHTML = "";
    const total = pageCount();
    if (allUsers.length <= pageSize) return;

    const info = document.createElement("span");
    info.classList.add("af-user-results-pager-info");
    const start = page * pageSize + 1;
    const end = Math.min(allUsers.length, start + pageSize - 1);
    info.textContent = `${start}–${end} of ${allUsers.length}`;

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.textContent = "Previous";
    prevBtn.classList.add("af-user-results-pager-btn");
    prevBtn.disabled = page <= 0;
    prevBtn.addEventListener("click", () => {
      page = Math.max(0, page - 1);
      render();
    });

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.textContent = "Next";
    nextBtn.classList.add("af-user-results-pager-btn");
    nextBtn.disabled = page >= total - 1;
    nextBtn.addEventListener("click", () => {
      page = Math.min(total - 1, page + 1);
      render();
    });

    pagerBar.appendChild(info);
    pagerBar.appendChild(prevBtn);
    pagerBar.appendChild(nextBtn);
  }

  function render() {
    // Rows (and any open menu's original slot) are about to be discarded — if a menu is
    // currently detached to document.body, remove it outright rather than trying to
    // restore it into a row that's being thrown away.
    if (openMenuEl) {
      openMenuEl.remove();
      openMenuEl = null;
      openMenuHome = null;
      openMenuId = null;
    }
    thead.innerHTML = "";
    tbody.innerHTML = "";

    if (!allUsers.length) {
      table.classList.add("af-user-results-table--hidden");
      emptyState.textContent = emptyText;
      emptyState.classList.add("af-user-results-empty--visible");
      pagerBar.innerHTML = "";
      return;
    }
    table.classList.remove("af-user-results-table--hidden");
    emptyState.classList.remove("af-user-results-empty--visible");

    const headerRow = document.createElement("tr");
    headerRow.appendChild(buildHeaderCell("Name"));
    headerRow.appendChild(buildHeaderCell("User ID"));
    headerRow.appendChild(buildHeaderCell("Connection"));
    headerRow.appendChild(buildHeaderCell("Logins", "logins_count"));
    headerRow.appendChild(buildHeaderCell("Latest Login", "last_login"));
    headerRow.appendChild(buildHeaderCell(""));
    thead.appendChild(headerRow);

    const sorted = sortedUsers();
    const pageStart = page * pageSize;
    const pageUsers = sorted.slice(pageStart, pageStart + pageSize);
    pageUsers.forEach((user) => tbody.appendChild(buildRow(user)));

    buildPager();
  }

  // Splits a string containing one or more back-to-back top-level JSON values
  // (e.g. "[...][...] " or "{...}{...}") into its individual JSON substrings,
  // by walking brace/bracket depth while respecting quoted strings.
  function splitConcatenatedJson(str) {
    const chunks = [];
    let depth = 0;
    let start = -1;
    let inString = false;
    let escapeNext = false;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (escapeNext) {
        escapeNext = false;
        continue;
      }
      if (inString) {
        if (ch === "\\") escapeNext = true;
        else if (ch === '"') inString = false;
        continue;
      }
      if (ch === '"') {
        inString = true;
        continue;
      }
      if (ch === "[" || ch === "{") {
        if (depth === 0) start = i;
        depth++;
      } else if (ch === "]" || ch === "}") {
        depth--;
        if (depth === 0 && start !== -1) {
          chunks.push(str.slice(start, i + 1));
          start = -1;
        }
      }
    }
    return chunks;
  }

  // Accepts a live array (results passed as a literal params array), a single JSON
  // string, or — because a shared variable populated by a re-run/looped Flow step can
  // end up holding several JSON values concatenated with no separator, e.g. "[...][...]" —
  // a string containing multiple top-level JSON values. In the latter case, every array
  // found is flattened together (later duplicates of the same user_id are kept once).
  function coerceToArray(value) {
    if (Array.isArray(value)) return value;
    if (typeof value !== "string" || !value.trim()) return [];

    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      // Fall through to concatenated-JSON recovery below.
    }

    const chunks = splitConcatenatedJson(value);
    if (chunks.length <= 1) return [];

    const seen = new Set();
    const merged = [];
    chunks.forEach((chunk) => {
      let parsedChunk;
      try {
        parsedChunk = JSON.parse(chunk);
      } catch {
        return;
      }
      const items = Array.isArray(parsedChunk) ? parsedChunk : [parsedChunk];
      items.forEach((item) => {
        const key = item && item.user_id ? item.user_id : JSON.stringify(item);
        if (seen.has(key)) return;
        seen.add(key);
        merged.push(item);
      });
    });
    return merged;
  }

  function readResultsFromHiddenField() {
    try {
      const values = context.form.getValues ? context.form.getValues() : {};
      const raw = values ? values[resultsField] : undefined;
      return coerceToArray(raw);
    } catch {
      return [];
    }
  }

  function mount() {
    const config = context.custom.getParams() || {};
    resultsField = config.resultsField || DEFAULT_RESULTS_FIELD;
    selectable = Boolean(config.selectable);
    advanceOnAction = Boolean(config.advanceOnAction);
    advanceOnSelect = Boolean(config.advanceOnSelect);
    rowActions = Array.isArray(config.rowActions) ? config.rowActions : DEFAULT_ROW_ACTIONS;
    emptyText = config.emptyText || DEFAULT_EMPTY_TEXT;
    pageSize = Number(config.pageSize) > 0 ? Number(config.pageSize) : 10;

    // `results` can come directly from params (a literal array, or a resolved
    // {{vars.*}}/{{fields.*}} template string) — this is the primary path. The hidden-field
    // read is a fallback for setups that write results to a form field instead of a shared
    // variable.
    const paramsResults = coerceToArray(config.results);
    allUsers = paramsResults.length ? paramsResults : readResultsFromHiddenField();
    console.log("[UserResultsList] params.results (raw):", config.results);
    console.log("[UserResultsList] resolved users:", allUsers);
    page = 0;
    selectedUserId = null;
    render();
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
      return {
        selectedUserId,
        action: selectedAction,
        user: selectedUser,
        resultCount: allUsers.length,
      };
    },
    block() {
      root.classList.add("af-user-results--blocked");
    },
    unblock() {
      root.classList.remove("af-user-results--blocked");
    },
  };
}
