export interface AttributeGroup {
  name: string;
  /** Case-insensitive regex source. Omitted for the catch-all group. */
  pattern?: string;
  /** Also match valueless JSX props (e.g. `autoFocus`). */
  includeShorthand?: boolean;
}

export declare const attributeGroups: AttributeGroup[];
