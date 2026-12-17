# Changelog

## v1.0.0

[compare changes](https://github.com/kikiutils/stylelint-config/compare/v0.7.0...v1.0.0)

### 🚀 Enhancements

- ⚠️  Make configOverrideMode optional and append extends/plugins when merging ([48c8513](https://github.com/kikiutils/stylelint-config/commit/48c8513))

### 🩹 Fixes

- Type parsed JSON and exports callback without any in scripts ([eb7fc35](https://github.com/kikiutils/stylelint-config/commit/eb7fc35))
- **generate-package-exports:** Verify exports when TMPDIR is a symlink ([b796967](https://github.com/kikiutils/stylelint-config/commit/b796967))
- **upgrade-dependencies:** Match the -c flag with " $* " ([99deb48](https://github.com/kikiutils/stylelint-config/commit/99deb48))
- Keep the `@else` exemption that clean-order's at-rule spacing rule drops ([c051c10](https://github.com/kikiutils/stylelint-config/commit/c051c10))
- **deps:** Declare postcss-html and stylelint-order, which the bundled configs need but don't install ([cddd9f4](https://github.com/kikiutils/stylelint-config/commit/cddd9f4))
- Ignore current Tailwind CSS v3/v4 at-rules and drop the nonexistent `@utilities` ([3e1efd4](https://github.com/kikiutils/stylelint-config/commit/3e1efd4))
- **scripts:** Keep stylelint a required peer when syncing peerDependenciesMeta ([d1d12a3](https://github.com/kikiutils/stylelint-config/commit/d1d12a3))

### 💅 Refactors

- Tidy up `scripts/generate-package-exports.ts` ([81691a0](https://github.com/kikiutils/stylelint-config/commit/81691a0))
- Simplify package export subpath handling ([3da4956](https://github.com/kikiutils/stylelint-config/commit/3da4956))

### 📖 Documentation

- Update README ([f926201](https://github.com/kikiutils/stylelint-config/commit/f926201))
- Update README ([74ca8af](https://github.com/kikiutils/stylelint-config/commit/74ca8af))
- Restructure README template ([225cd69](https://github.com/kikiutils/stylelint-config/commit/225cd69))
- Drop codecov token from README badge template ([09df1e6](https://github.com/kikiutils/stylelint-config/commit/09df1e6))
- **readme:** Fill in the package description, usage and badges ([699c7bf](https://github.com/kikiutils/stylelint-config/commit/699c7bf))
- **readme:** Trim to install and a minimal usage example ([b9491c0](https://github.com/kikiutils/stylelint-config/commit/b9491c0))

### 📦 Build

- Require Node.js 24.15.0 and target ES2025 ([5563821](https://github.com/kikiutils/stylelint-config/commit/5563821))
- **deps-dev:** Add type-fest as explicit devDependency ([42c4666](https://github.com/kikiutils/stylelint-config/commit/42c4666))
- **tsdown:** Use a glob entry so every src file becomes a subpath export ([49bedc5](https://github.com/kikiutils/stylelint-config/commit/49bedc5))

### 🏡 Chore

- Enable eslint cache and concurrency in lint scripts ([4398cae](https://github.com/kikiutils/stylelint-config/commit/4398cae))
- Upgrade deps ([2630587](https://github.com/kikiutils/stylelint-config/commit/2630587))
- Require a clean working tree for release ([3a64221](https://github.com/kikiutils/stylelint-config/commit/3a64221))
- Upgrade deps ([8a18e07](https://github.com/kikiutils/stylelint-config/commit/8a18e07))
- Exclude `@kikiutils/tsconfigs` from the minimum release age ([1c89d62](https://github.com/kikiutils/stylelint-config/commit/1c89d62))
- Forbid devDependency imports in published files ([8a236af](https://github.com/kikiutils/stylelint-config/commit/8a236af))
- Update vitest config ([b3dbdb3](https://github.com/kikiutils/stylelint-config/commit/b3dbdb3))
- Remove eslint `--concurrency=auto` args ([ca971d9](https://github.com/kikiutils/stylelint-config/commit/ca971d9))
- Update vscode settings ([aec3565](https://github.com/kikiutils/stylelint-config/commit/aec3565))
- Update editorconfig ([0e1168c](https://github.com/kikiutils/stylelint-config/commit/0e1168c))
- Update fam script ([205d65b](https://github.com/kikiutils/stylelint-config/commit/205d65b))
- **scripts:** Unify the shell script header ([8d787db](https://github.com/kikiutils/stylelint-config/commit/8d787db))
- **pnpm:** Disable workspace skills ([338b8c9](https://github.com/kikiutils/stylelint-config/commit/338b8c9))
- Upgrade deps ([fe32b0a](https://github.com/kikiutils/stylelint-config/commit/fe32b0a))
- Upgrade deps ([755f6ab](https://github.com/kikiutils/stylelint-config/commit/755f6ab))
- **package:** Prefill author ([3cf91e7](https://github.com/kikiutils/stylelint-config/commit/3cf91e7))
- Upgrade deps ([660a3a9](https://github.com/kikiutils/stylelint-config/commit/660a3a9))
- **package:** Fill in description and keywords ([0e4c49b](https://github.com/kikiutils/stylelint-config/commit/0e4c49b))

### ✅ Tests

- Restore spies and unstub envs and globals between tests ([f9b38cc](https://github.com/kikiutils/stylelint-config/commit/f9b38cc))

### 🎨 Styles

- Drop a section-label comment ([08828c4](https://github.com/kikiutils/stylelint-config/commit/08828c4))

### 🤖 CI

- Rewrite test and coverage workflow ([c74a01e](https://github.com/kikiutils/stylelint-config/commit/c74a01e))

#### ⚠️ Breaking Changes

- ⚠️  Make configOverrideMode optional and append extends/plugins when merging ([48c8513](https://github.com/kikiutils/stylelint-config/commit/48c8513))

### ❤️ Contributors

- Kiki-kanri

## v0.7.0

[compare changes](https://github.com/kikiutils/stylelint-config/compare/v0.6.1...v0.7.0)

### 🚀 Enhancements

- Enable three additional SCSS validation rules ([749c7dc](https://github.com/kikiutils/stylelint-config/commit/749c7dc))

### 💅 Refactors

- **scripts:** Rename peer dependency metadata updater to sync ([cc094ef](https://github.com/kikiutils/stylelint-config/commit/cc094ef))
- ⚠️  Remove obsolete ignoreDeprecatedApply option ([84af36b](https://github.com/kikiutils/stylelint-config/commit/84af36b))

### 📦 Build

- Pin TypeScript override and organize maintenance scripts ([b878c55](https://github.com/kikiutils/stylelint-config/commit/b878c55))
- Simplify tsdown configuration and add type validation ([5ba0dcb](https://github.com/kikiutils/stylelint-config/commit/5ba0dcb))
- Generate scoped wildcard package exports from entries ([051558a](https://github.com/kikiutils/stylelint-config/commit/051558a))

### 🏡 Chore

- Update `pnpm-workspace.yaml` ([307ba57](https://github.com/kikiutils/stylelint-config/commit/307ba57))
- Remove `@typescript-eslint/eslint-plugin` from `overrides` ([9a7922a](https://github.com/kikiutils/stylelint-config/commit/9a7922a))
- Update `minimumReleaseAgeExcludes` ([362ebd7](https://github.com/kikiutils/stylelint-config/commit/362ebd7))
- Update pnpm config ([17fefba](https://github.com/kikiutils/stylelint-config/commit/17fefba))
- Refine template export exclusions and script entrypoint ([4ffddaa](https://github.com/kikiutils/stylelint-config/commit/4ffddaa))
- Lint code ([1c5c42d](https://github.com/kikiutils/stylelint-config/commit/1c5c42d))
- Upgrade deps ([d4dce0c](https://github.com/kikiutils/stylelint-config/commit/d4dce0c))
- Lint code ([ee81f39](https://github.com/kikiutils/stylelint-config/commit/ee81f39))
- Update ignore files ([aceb847](https://github.com/kikiutils/stylelint-config/commit/aceb847))
- Upgrade deps ([bb1a7f0](https://github.com/kikiutils/stylelint-config/commit/bb1a7f0))
- Lint code ([0a6e534](https://github.com/kikiutils/stylelint-config/commit/0a6e534))
- Add `ts-extras` dev deps ([27cd34d](https://github.com/kikiutils/stylelint-config/commit/27cd34d))

#### ⚠️ Breaking Changes

- ⚠️  Remove obsolete ignoreDeprecatedApply option ([84af36b](https://github.com/kikiutils/stylelint-config/commit/84af36b))

### ❤️ Contributors

- Kiki-kanri

## v0.6.1

[compare changes](https://github.com/kikiutils/stylelint-config/compare/v0.6.0...v0.6.1)

### 🩹 Fixes

- **deps:** Pin TypeScript ESLint plugin to avoid false positives ([eadca5a](https://github.com/kikiutils/stylelint-config/commit/eadca5a))
- Resolve Stylelint configs and plugins to absolute paths ([187b558](https://github.com/kikiutils/stylelint-config/commit/187b558))

### 🏡 Chore

- Add `pnpm-workspace.yaml` ([bcd3c17](https://github.com/kikiutils/stylelint-config/commit/bcd3c17))
- Update `pnpm-workspace.yaml` ([fe5e43f](https://github.com/kikiutils/stylelint-config/commit/fe5e43f))
- Update `pnpm-workspace.yaml` ([5f000dd](https://github.com/kikiutils/stylelint-config/commit/5f000dd))
- Upgrade deps ([4f0b8da](https://github.com/kikiutils/stylelint-config/commit/4f0b8da))
- Update `.gitignore` ([87bd40c](https://github.com/kikiutils/stylelint-config/commit/87bd40c))
- Update ignore files ([d91f81e](https://github.com/kikiutils/stylelint-config/commit/d91f81e))
- Update `modify-files-permissions.sh` ([e5d2bee](https://github.com/kikiutils/stylelint-config/commit/e5d2bee))

### ❤️ Contributors

- Kiki-kanri

## v0.6.0

[compare changes](https://github.com/kikiutils/stylelint-config/compare/v0.5.0...v0.6.0)

### 🏡 Chore

- Ignore local AI tooling artifacts ([7cf272b](https://github.com/kikiutils/stylelint-config/commit/7cf272b))
- Update `modify-files-permissions.sh` ([c56f31f](https://github.com/kikiutils/stylelint-config/commit/c56f31f))
- Update `modify-files-permissions.sh` ([249c4c8](https://github.com/kikiutils/stylelint-config/commit/249c4c8))
- Update `modify-files-permissions.sh` ([4c193c3](https://github.com/kikiutils/stylelint-config/commit/4c193c3))
- Update `.gitignore` ([5d5bbc5](https://github.com/kikiutils/stylelint-config/commit/5d5bbc5))
- ⚠️  Upgrade deps ([5283e8a](https://github.com/kikiutils/stylelint-config/commit/5283e8a))

#### ⚠️ Breaking Changes

- ⚠️  Upgrade deps ([5283e8a](https://github.com/kikiutils/stylelint-config/commit/5283e8a))

### ❤️ Contributors

- Kiki-kanri

## v0.5.0

[compare changes](https://github.com/kikiutils/stylelint-config/compare/v0.4.1...v0.5.0)

### 🏡 Chore

- Update vscode settings ([7b2f6f9](https://github.com/kikiutils/stylelint-config/commit/7b2f6f9))
- Update eslint config ([77a5f00](https://github.com/kikiutils/stylelint-config/commit/77a5f00))
- Update deps, tsdown config and package scripts ([5ada952](https://github.com/kikiutils/stylelint-config/commit/5ada952))
- Update deps and configs ([6082b0e](https://github.com/kikiutils/stylelint-config/commit/6082b0e))
- Add `.gitattributes` ([4645112](https://github.com/kikiutils/stylelint-config/commit/4645112))
- Add `.omx/` to `.gitignore` ([a9a8cfa](https://github.com/kikiutils/stylelint-config/commit/a9a8cfa))
- Update scripts ([723523c](https://github.com/kikiutils/stylelint-config/commit/723523c))
- ⚠️  Upgrade deps ([5dd5dd3](https://github.com/kikiutils/stylelint-config/commit/5dd5dd3))

### 🤖 CI

- Update node versions ([8f4edfd](https://github.com/kikiutils/stylelint-config/commit/8f4edfd))

#### ⚠️ Breaking Changes

- ⚠️  Upgrade deps ([5dd5dd3](https://github.com/kikiutils/stylelint-config/commit/5dd5dd3))

### ❤️ Contributors

- Kiki-kanri

## v0.4.1

[compare changes](https://github.com/kikiutils/stylelint-config/compare/v0.4.0...v0.4.1)

### 🏡 Chore

- Update deps ([3594cf9](https://github.com/kikiutils/stylelint-config/commit/3594cf9))

### ❤️ Contributors

- Kiki-kanri

## v0.4.0

[compare changes](https://github.com/kikiutils/stylelint-config/compare/v0.3.1...v0.4.0)

### 🩹 Fixes

- Adjust `customExports` order in `tsdown.config` to move wildcard (`*`) exports to the end ([0b3f357](https://github.com/kikiutils/stylelint-config/commit/0b3f357))

### 🏡 Chore

- ⚠️  Upgrade deps ([7f78425](https://github.com/kikiutils/stylelint-config/commit/7f78425))
- Update tsdown config ([a01d8dd](https://github.com/kikiutils/stylelint-config/commit/a01d8dd))

#### ⚠️ Breaking Changes

- ⚠️  Upgrade deps ([7f78425](https://github.com/kikiutils/stylelint-config/commit/7f78425))

### ❤️ Contributors

- Kiki-kanri

## v0.3.1

[compare changes](https://github.com/kikiutils/stylelint-config/compare/v0.3.0...v0.3.1)

### 🏡 Chore

- Replace `lodash` with `es-toolkit` ([82ff883](https://github.com/kikiutils/stylelint-config/commit/82ff883))

### ❤️ Contributors

- Kiki-kanri

## v0.3.0

[compare changes](https://github.com/kikiutils/stylelint-config/compare/v0.2.0...v0.3.0)

### 🚀 Enhancements

- Add `update-peer-dependencies-meta.ts` ([643c006](https://github.com/kikiutils/stylelint-config/commit/643c006))

### 🩹 Fixes

- Resolve alias configuration error in tsdown setup ([656e2e0](https://github.com/kikiutils/stylelint-config/commit/656e2e0))
- Add missing -b flag to typecheck command ([cf0c795](https://github.com/kikiutils/stylelint-config/commit/cf0c795))
- Remove custom exports configuration from tsdown ([efb18bc](https://github.com/kikiutils/stylelint-config/commit/efb18bc))
- Remove tsdown `remove-types-js` plugin ([6922c2f](https://github.com/kikiutils/stylelint-config/commit/6922c2f))
- Remove tsdown remove-types-js plugin and custom exports configuration ([735a3a9](https://github.com/kikiutils/stylelint-config/commit/735a3a9))
- Ensure tsdown `customExports` returns after deleting keys containing internals ([7324bab](https://github.com/kikiutils/stylelint-config/commit/7324bab))

### 💅 Refactors

- **tsconfig:** Separate references so src and tests use different settings ([df472e2](https://github.com/kikiutils/stylelint-config/commit/df472e2))
- Rename func parameters in `arr.map` and similar methods to `item` for consistency ([c5768ac](https://github.com/kikiutils/stylelint-config/commit/c5768ac))
- Tidy up code ([1a92f2c](https://github.com/kikiutils/stylelint-config/commit/1a92f2c))

### 📖 Documentation

- Update README ([63ba464](https://github.com/kikiutils/stylelint-config/commit/63ba464))

### 📦 Build

- ⚠️  Switch builder to tsdown and convert package to pure ESM ([d307be4](https://github.com/kikiutils/stylelint-config/commit/d307be4))
- Clean up js files under `dist/types` after tsdown build and update exports config ([2affd31](https://github.com/kikiutils/stylelint-config/commit/2affd31))
- Clean up js files under `dist/types` after tsdown build and update exports config ([299e647](https://github.com/kikiutils/stylelint-config/commit/299e647))
- Clean up js files under `dist/types` after tsdown build and update exports config ([6fa1d2b](https://github.com/kikiutils/stylelint-config/commit/6fa1d2b))
- Update tsdown config to treat all dependencies as external ([f5e4f7a](https://github.com/kikiutils/stylelint-config/commit/f5e4f7a))
- Update tsdown customExports to remove entries with keys containing "internals" ([59b1622](https://github.com/kikiutils/stylelint-config/commit/59b1622))
- Update tsdown entry ([2e67d6b](https://github.com/kikiutils/stylelint-config/commit/2e67d6b))
- Set tsdown external from package.json instead of using wildcard * ([7dc5f28](https://github.com/kikiutils/stylelint-config/commit/7dc5f28))
- Update `customExports` rules to enable IDE import hints for package usage ([e4111c0](https://github.com/kikiutils/stylelint-config/commit/e4111c0))
- Update `customExports` rules to enable IDE import hints for package usage ([fa88888](https://github.com/kikiutils/stylelint-config/commit/fa88888))

### 🏡 Chore

- **scripts:** Ensure all scripts `cd` to their current directory correctly ([5362c3b](https://github.com/kikiutils/stylelint-config/commit/5362c3b))
- Set `--max-warnings=0` for `lint` and `lint:fix` ([bffe476](https://github.com/kikiutils/stylelint-config/commit/bffe476))
- Set eslint config to enable `lib` mode ([59e03e4](https://github.com/kikiutils/stylelint-config/commit/59e03e4))
- Disable `ts/explicit-function-return-type` eslint rule ([5190f6b](https://github.com/kikiutils/stylelint-config/commit/5190f6b))
- Lint code ([f8f0974](https://github.com/kikiutils/stylelint-config/commit/f8f0974))
- **test:** Migrate from `jest` to `vitest` ([9a9d869](https://github.com/kikiutils/stylelint-config/commit/9a9d869))
- Split `tsconfig` and create build-specific config for production builds ([564b6d2](https://github.com/kikiutils/stylelint-config/commit/564b6d2))
- **vitest:** Configure coverage to collect files only under `src/` ([e2c7f65](https://github.com/kikiutils/stylelint-config/commit/e2c7f65))
- Upgrade dependencies and remove `@types/node` ([32aaf31](https://github.com/kikiutils/stylelint-config/commit/32aaf31))
- Wrap all variable expansions in scripts with `${}` ([82c47c9](https://github.com/kikiutils/stylelint-config/commit/82c47c9))
- Update dependencies and modify scripts ([374cc56](https://github.com/kikiutils/stylelint-config/commit/374cc56))
- ⚠️  Drop support for Node.js 18.12.1, set minimum supported version to 20 ([32c6ad3](https://github.com/kikiutils/stylelint-config/commit/32c6ad3))
- Bump tsconfig target to es2023 ([b9185b7](https://github.com/kikiutils/stylelint-config/commit/b9185b7))
- Update `.gitignore` ([1465997](https://github.com/kikiutils/stylelint-config/commit/1465997))
- **ci:** Configure pnpm cache in workflow ([79e2264](https://github.com/kikiutils/stylelint-config/commit/79e2264))
- **ci:** Remove pnpm cache configure in workflow ([abc0801](https://github.com/kikiutils/stylelint-config/commit/abc0801))
- ⚠️  Drop support for Node.js 20, set minimum supported version to 22 ([3319820](https://github.com/kikiutils/stylelint-config/commit/3319820))
- Upgrade devDependencies ([57244a0](https://github.com/kikiutils/stylelint-config/commit/57244a0))
- Set tsdown alias and tsconfig paths ([be49779](https://github.com/kikiutils/stylelint-config/commit/be49779))
- Update tsdown config ([fc9e7cb](https://github.com/kikiutils/stylelint-config/commit/fc9e7cb))
- Add `tsconfig.base.json` ([f6ba6dd](https://github.com/kikiutils/stylelint-config/commit/f6ba6dd))
- Update eslint config ([99cd82e](https://github.com/kikiutils/stylelint-config/commit/99cd82e))
- Update tsdown entry ([9cbb6bb](https://github.com/kikiutils/stylelint-config/commit/9cbb6bb))
- Disable `isolatedDeclarations` ([85f066e](https://github.com/kikiutils/stylelint-config/commit/85f066e))
- Update eslint config ([09d584b](https://github.com/kikiutils/stylelint-config/commit/09d584b))
- Update all scripts ([fa5e797](https://github.com/kikiutils/stylelint-config/commit/fa5e797))
- Set minimum supported version to 22.12.0 ([76e8cc1](https://github.com/kikiutils/stylelint-config/commit/76e8cc1))
- Remove alias config ([e353604](https://github.com/kikiutils/stylelint-config/commit/e353604))
- Change `update-peer-dependencies-meta.ts` to non-executable permission file ([62a7690](https://github.com/kikiutils/stylelint-config/commit/62a7690))
- Update base tsconfig ([26f4158](https://github.com/kikiutils/stylelint-config/commit/26f4158))
- Add `.editorconfig` ([11056ce](https://github.com/kikiutils/stylelint-config/commit/11056ce))
- Upgrade devDependencies ([aca04e8](https://github.com/kikiutils/stylelint-config/commit/aca04e8))
- Replace `@kikiutils/changelogen` with `changelogen` ([8d1d648](https://github.com/kikiutils/stylelint-config/commit/8d1d648))
- Update script ([44312fb](https://github.com/kikiutils/stylelint-config/commit/44312fb))
- Update `pnpm.onlyBuiltDependencies` ([9788a78](https://github.com/kikiutils/stylelint-config/commit/9788a78))
- Update tsdown config ([59407a9](https://github.com/kikiutils/stylelint-config/commit/59407a9))
- Disable tsdown `fixedExtension` config ([9039405](https://github.com/kikiutils/stylelint-config/commit/9039405))
- Update eslint config ([e75c3d7](https://github.com/kikiutils/stylelint-config/commit/e75c3d7))

### ✅ Tests

- Change vitest config file to mjs ([5c3bc1f](https://github.com/kikiutils/stylelint-config/commit/5c3bc1f))
- Fix vitest config to correctly load tsconfig and aliases ([0522f79](https://github.com/kikiutils/stylelint-config/commit/0522f79))

### 🤖 CI

- Update test workflow ([1519e46](https://github.com/kikiutils/stylelint-config/commit/1519e46))
- Update condition for uploading to Codecov in workflow job ([39851ac](https://github.com/kikiutils/stylelint-config/commit/39851ac))
- Set `--prod=false` when install dependencies ([93d7945](https://github.com/kikiutils/stylelint-config/commit/93d7945))
- Remove `--prod=false` flag when install dependencies ([249def0](https://github.com/kikiutils/stylelint-config/commit/249def0))
- Update config file ([cfba23c](https://github.com/kikiutils/stylelint-config/commit/cfba23c))

#### ⚠️ Breaking Changes

- ⚠️  Switch builder to tsdown and convert package to pure ESM ([d307be4](https://github.com/kikiutils/stylelint-config/commit/d307be4))
- ⚠️  Drop support for Node.js 18.12.1, set minimum supported version to 20 ([32c6ad3](https://github.com/kikiutils/stylelint-config/commit/32c6ad3))
- ⚠️  Drop support for Node.js 20, set minimum supported version to 22 ([3319820](https://github.com/kikiutils/stylelint-config/commit/3319820))

### ❤️ Contributors

- Kiki-kanri

## v0.2.0

[compare changes](https://github.com/kikiutils/stylelint-config/compare/v0.1.0...v0.2.0)

### 🚀 Enhancements

- Add `ignoreUtilityAtRules` option and functionally ([464c7af](https://github.com/kikiutils/stylelint-config/commit/464c7af))

### 🩹 Fixes

- Correct badge src in README ([69798a4](https://github.com/kikiutils/stylelint-config/commit/69798a4))

### 📖 Documentation

- Replace `%2F` with `/` in badge URLs in README ([4aaf916](https://github.com/kikiutils/stylelint-config/commit/4aaf916))

### 🏡 Chore

- Ensure all scripts change to their own directory before execution ([9be5fbf](https://github.com/kikiutils/stylelint-config/commit/9be5fbf))
- Update ignore files ([c81c294](https://github.com/kikiutils/stylelint-config/commit/c81c294))
- Upgrade dependencies ([e97f416](https://github.com/kikiutils/stylelint-config/commit/e97f416))
- Remove unused dependencies ([5c961f1](https://github.com/kikiutils/stylelint-config/commit/5c961f1))

### ❤️ Contributors

- kiki-kanri

## v0.1.0

[compare changes](https://github.com/kikiutils/stylelint-config/compare/e853831...v0.1.0)

### 🚀 Enhancements

- Add main feature files ([c047c78](https://github.com/kikiutils/stylelint-config/commit/c047c78))

### 📖 Documentation

- Update README badges urls ([499bc71](https://github.com/kikiutils/stylelint-config/commit/499bc71))

### 🏡 Chore

- Format script ([16ca049](https://github.com/kikiutils/stylelint-config/commit/16ca049))
- Update file permissions after installing or updating dependencies ([d141f76](https://github.com/kikiutils/stylelint-config/commit/d141f76))
- Add `--hideAuthorEmail` flag to bumplog command ([382091b](https://github.com/kikiutils/stylelint-config/commit/382091b))
- Add typecheck command to package.json scripts ([2a1f7e0](https://github.com/kikiutils/stylelint-config/commit/2a1f7e0))
- Rename `jest.config.js` to `jest.config.mjs` ([76371a1](https://github.com/kikiutils/stylelint-config/commit/76371a1))
- Reorder lint, test, and build steps in release command ([b63dcb4](https://github.com/kikiutils/stylelint-config/commit/b63dcb4))
- Disable `isolatedDeclarations` in tsconfig ([ed1636f](https://github.com/kikiutils/stylelint-config/commit/ed1636f))
- Update `modify-files-permissions.sh` ([89f72e3](https://github.com/kikiutils/stylelint-config/commit/89f72e3))
- Add option to `upgrade-dependencies.sh` to clean `node_modules` and `pnpm-lock.yaml` before upgrading ([e542b14](https://github.com/kikiutils/stylelint-config/commit/e542b14))
- Upgrade dependencies ([d3ee5a7](https://github.com/kikiutils/stylelint-config/commit/d3ee5a7))
- Update package base info ([1cf5b45](https://github.com/kikiutils/stylelint-config/commit/1cf5b45))
- Add required dependencies ([422cc60](https://github.com/kikiutils/stylelint-config/commit/422cc60))

### ✅ Tests

- Add pass test unit ([d7b98bd](https://github.com/kikiutils/stylelint-config/commit/d7b98bd))

### 🤖 CI

- Add test github workflow config file ([dd421d1](https://github.com/kikiutils/stylelint-config/commit/dd421d1))

### ❤️ Contributors

- kiki-kanri
