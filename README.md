# @sidequestboy/code-style

Shared ESLint and Prettier config.

JSX attribute order is enforced by ESLint (`perfectionist/sort-jsx-props`,
auto-fixable with `eslint --fix`) and defined in
[`attribute-order.js`](./attribute-order.js). Prettier only formats; it does not
reorder attributes.

1. Identifiers: `id`, `class`, `name`
2. Core functional: `type`, `href`, `src`, `for`, `action`, `method`
3. Data & framework: `data-*`, `v-*`, `ng-*`, `x-*`, `:*`, `@*`
4. Content & media: `alt`, `title`, `placeholder`, `value`, `width`, `height`
5. Everything else
6. Accessibility: `role`, `aria-*`, `tabindex`
7. Boolean states: `required`, `disabled`, `checked`, `readonly`, `hidden`
   (plus valueless JSX props)

## Install

```sh
npm install -D github:sidequestboy/code-style eslint prettier
```

Pin a version with a tag: `github:sidequestboy/code-style#v0.1.0`.

## Usage

### ESLint

Next.js projects (also needs `eslint-config-next`):

```js
// eslint.config.mjs
import { defineConfig } from "eslint/config";
import sidequestboy from "@sidequestboy/code-style/eslint/next";

export default defineConfig([...sidequestboy]);
```

Other projects:

```js
import sidequestboy from "@sidequestboy/code-style/eslint";
```

### Prettier

```json
// package.json
"prettier": "@sidequestboy/code-style/prettier"
```

To override options, use a `prettier.config.mjs` instead:

```js
import base from "@sidequestboy/code-style/prettier";

export default { ...base, semi: false };
```

## Releasing

Bump `version` in `package.json`, commit, then:

```sh
git tag v0.x.y && git push --follow-tags
```
