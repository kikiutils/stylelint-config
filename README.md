# @kikiutils/stylelint-config

[![npm version][npm-version-src]][npm-version-href]
[![npm downloads][npm-downloads-src]][npm-downloads-href]
[![Node.js][node-src]][node-href]
[![codecov][codecov-src]][codecov-href]
[![License][license-src]][license-href]

Shareable Stylelint config for SCSS in HTML and Vue files, built on `stylelint-config-standard-scss` with `stylelint-config-clean-order` property ordering and ignored-property checks. ESM only.

- [✨ Release Notes](./CHANGELOG.md)

## Installation

```bash
pnpm add -D @kikiutils/stylelint-config stylelint
```

## Usage

```js
// stylelint.config.mjs
import { vue } from '@kikiutils/stylelint-config';

export default vue;
```

Use `createConfig` to customize a preset.

## License

[MIT License](./LICENSE)

<!-- Badges -->
[npm-version-href]: https://npmjs.com/package/@kikiutils/stylelint-config
[npm-version-src]: https://img.shields.io/npm/v/@kikiutils/stylelint-config/latest.svg?colorA=18181b&colorB=28cf8d&style=flat

[npm-downloads-href]: https://npmjs.com/package/@kikiutils/stylelint-config
[npm-downloads-src]: https://img.shields.io/npm/dm/@kikiutils/stylelint-config.svg?colorA=18181b&colorB=28cf8d&style=flat

[node-href]: ./package.json
[node-src]: https://img.shields.io/node/v/@kikiutils/stylelint-config?colorA=18181b&colorB=28cf8d&style=flat

[codecov-href]: https://codecov.io/gh/kikiutils/stylelint-config
[codecov-src]: https://codecov.io/gh/kikiutils/stylelint-config/graph/badge.svg

[license-href]: https://github.com/kikiutils/stylelint-config/blob/main/LICENSE
[license-src]: https://img.shields.io/github/license/kikiutils/stylelint-config?colorA=18181b&colorB=28cf8d&style=flat
