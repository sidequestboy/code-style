import organizeAttributes from "prettier-plugin-organize-attributes";

import { attributeGroups } from "./attribute-order.js";

/** @type {import("prettier").Config} */
const config = {
  plugins: [organizeAttributes],
  singleAttributePerLine: true,
  attributeGroups: attributeGroups.map((group) => group.pattern ?? "$DEFAULT"),
  attributeSort: "ASC",
  attributeIgnoreCase: true,
};

export default config;
