import { globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

import base from "./index.js";

/** Next.js config: eslint-config-next (core web vitals + TS) plus the base config. */
const config = [
  ...nextVitals,
  ...nextTs,
  ...base,
  {
    name: "sidequestboy/next-overrides",
    rules: {
      // Conflicts with perfectionist/sort-jsx-props.
      "react/jsx-sort-props": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
];

export default config;
