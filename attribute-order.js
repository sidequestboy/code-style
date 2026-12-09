// Single source of truth for attribute order, shared by the ESLint (JSX) and
// Prettier (HTML/Vue/Angular) configs. Patterns are matched case-insensitively
// and cover both HTML and JSX spellings (class/className, for/htmlFor, ...).
// Groups are ordered as listed; attributes within a group are sorted
// alphabetically. A group without a pattern collects everything unmatched.
export const attributeGroups = [
  // 1. Identifiers
  { name: "id", pattern: "^id$" },
  { name: "class", pattern: "^(class|className)$" },
  { name: "name", pattern: "^name$" },

  // 2. Core functional attributes
  { name: "type", pattern: "^type$" },
  { name: "href", pattern: "^href$" },
  { name: "src", pattern: "^src$" },
  { name: "for", pattern: "^(for|htmlFor)$" },
  { name: "action", pattern: "^action$" },
  { name: "method", pattern: "^method$" },

  // 3. Data & framework attributes
  { name: "data", pattern: "^(data-|v-|ng-|x-|:|@)" },

  // 4. Content & media
  {
    name: "content",
    pattern: "^(alt|title|placeholder|value|defaultValue|width|height)$",
  },

  // Everything else (event handlers, style, lang, key, ...)
  { name: "unknown" },

  // 5. Accessibility
  { name: "a11y", pattern: "^(role$|aria-|tabindex$)" },

  // 6. Boolean states (in JSX, valueless props like `autoFocus` also count)
  {
    name: "boolean",
    pattern: "^(required|disabled|checked|defaultChecked|readonly|hidden)$",
    includeShorthand: true,
  },
];
