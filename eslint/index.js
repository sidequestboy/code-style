import perfectionist from "eslint-plugin-perfectionist";

import { attributeGroups } from "../attribute-order.js";

const customGroups = attributeGroups
  .filter((group) => group.pattern)
  .map(({ name, pattern, includeShorthand }) => {
    const elementNamePattern = { pattern, flags: "i" };
    return includeShorthand
      ? {
          groupName: name,
          anyOf: [{ elementNamePattern }, { modifiers: ["shorthand"] }],
        }
      : { groupName: name, elementNamePattern };
  });

/** Base config: attribute ordering for JSX in JS/TS files. */
const config = [
  {
    name: "sidequestboy/jsx-attribute-order",
    files: ["**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}"],
    plugins: { perfectionist },
    rules: {
      "perfectionist/sort-jsx-props": [
        "error",
        {
          type: "alphabetical",
          ignoreCase: true,
          groups: attributeGroups.map((group) => group.name),
          customGroups,
        },
      ],
    },
  },
];

export default config;
