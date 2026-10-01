/**
 * Auth0 Forms custom field component: a user-search bar with a "search by"
 * selector (email / phone_number / user_id / customer_id).
 *
 * Paste this into a Form's Custom Field > Source code editor.
 * See README.md in this folder for Params / JSON Schema / CSS to pair with it.
 */
function UserSearchBar(context) {
  const DEFAULT_OPTIONS = [
    { value: "email", label: "Email" },
    { value: "phone_number", label: "Phone number" },
    { value: "user_id", label: "Auth0 User ID" },
    { value: "customer_id", label: "Customer ID" },
  ];
  const DEFAULT_FIELD_MAP = {
    email: "email",
    phone_number: "phone_number",
    user_id: "user_id",
    customer_id: "app_metadata.customer_id",
  };
  const DEFAULT_SEARCH_BY_LABEL = "Search by:";
  const DEFAULT_RESET_LABEL = "Reset";
  const DEFAULT_PLACEHOLDER = "Search for a user's {{searchBy}}";

  let options = DEFAULT_OPTIONS;
  let fieldMap = DEFAULT_FIELD_MAP;
  let placeholderTemplate = DEFAULT_PLACEHOLDER;
  let searchBy = DEFAULT_OPTIONS[0].value;
  let query = "";

  const root = document.createElement("div");
  root.classList.add("af-user-search-bar");

  const inputWrap = document.createElement("div");
  inputWrap.classList.add("af-user-search-bar-input-wrap");

  const icon = document.createElement("span");
  icon.classList.add("af-user-search-bar-icon");
  icon.setAttribute("aria-hidden", "true");
  icon.innerHTML =
    '<svg viewBox="0 0 20 20" width="16" height="16" fill="none"><path d="M13.5 13.5 17 17M15.5 9a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const input = document.createElement("input");
  input.type = "text";
  input.autocomplete = "off";
  input.classList.add("af-stringField-input", "af-user-search-bar-input");
  input.addEventListener("input", () => {
    query = input.value;
    updateResetVisibility();
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      context.form.goForward();
    }
  });

  inputWrap.appendChild(icon);
  inputWrap.appendChild(input);

  const controls = document.createElement("div");
  controls.classList.add("af-user-search-bar-controls");

  const searchByLabel = document.createElement("span");
  searchByLabel.classList.add("af-user-search-bar-searchby-label");

  const select = document.createElement("select");
  select.classList.add("af-user-search-bar-select");
  select.addEventListener("change", () => {
    searchBy = select.value;
    updatePlaceholder();
  });

  const resetButton = document.createElement("button");
  resetButton.type = "button";
  resetButton.classList.add("af-user-search-bar-reset");
  resetButton.addEventListener("click", () => {
    input.value = "";
    query = "";
    select.value = options[0].value;
    searchBy = options[0].value;
    updatePlaceholder();
    updateResetVisibility();
    input.focus();
  });

  const resetIcon = document.createElement("span");
  resetIcon.classList.add("af-user-search-bar-reset-icon");
  resetIcon.setAttribute("aria-hidden", "true");
  resetIcon.innerHTML =
    '<svg viewBox="0 0 20 20" width="12" height="12" fill="none"><path d="M4 4l12 12M16 4 4 16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  const resetLabel = document.createElement("span");
  resetButton.appendChild(resetIcon);
  resetButton.appendChild(resetLabel);

  controls.appendChild(searchByLabel);
  controls.appendChild(select);
  controls.appendChild(resetButton);

  root.appendChild(inputWrap);
  root.appendChild(controls);

  function optionLabel(value) {
    const found = options.find((o) => o.value === value);
    return found ? found.label : value;
  }

  function updatePlaceholder() {
    input.placeholder = placeholderTemplate.replace(
      "{{searchBy}}",
      optionLabel(searchBy).toLowerCase()
    );
  }

  function updateResetVisibility() {
    resetButton.classList.toggle(
      "af-user-search-bar-reset--visible",
      query.trim().length > 0
    );
  }

  function buildOptions() {
    select.innerHTML = "";
    options.forEach((opt) => {
      const optionEl = document.createElement("option");
      optionEl.value = opt.value;
      optionEl.textContent = opt.label;
      select.appendChild(optionEl);
    });
    select.value = searchBy;
  }

  // Escapes a value for safe interpolation into a Lucene-style query string
  // (Management API's `q` param), e.g. for building `email:"value"`.
  function escapeForLucene(value) {
    return String(value).replace(/(["\\])/g, "\\$1");
  }

  function buildQueryString(field, value) {
    const indexField = fieldMap[field] || field;
    return `${indexField}:"${escapeForLucene(value)}"`;
  }

  function mount() {
    const config = context.custom.getParams() || {};
    if (Array.isArray(config.options) && config.options.length) {
      options = config.options;
    }
    if (config.fieldMap && typeof config.fieldMap === "object") {
      fieldMap = { ...DEFAULT_FIELD_MAP, ...config.fieldMap };
    }
    placeholderTemplate = config.placeholder || DEFAULT_PLACEHOLDER;
    searchBy = config.defaultSearchBy || options[0].value;
    searchByLabel.textContent = config.searchByLabel || DEFAULT_SEARCH_BY_LABEL;
    resetLabel.textContent = config.resetLabel || DEFAULT_RESET_LABEL;

    buildOptions();
    updatePlaceholder();
    updateResetVisibility();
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
      const trimmed = query.trim();
      if (!trimmed) {
        throw new Error(`Enter a value to search for.`);
      }
      return {
        searchBy,
        query: trimmed,
        query_string: buildQueryString(searchBy, trimmed),
      };
    },
    onFocus() {
      root.classList.add("af-user-search-bar--focused");
    },
    onBlur() {
      root.classList.remove("af-user-search-bar--focused");
    },
    block() {
      input.disabled = true;
      select.disabled = true;
      resetButton.disabled = true;
    },
    unblock() {
      input.disabled = false;
      select.disabled = false;
      resetButton.disabled = false;
    },
  };
}
