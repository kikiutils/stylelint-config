import { fileURLToPath } from 'node:url';

import { mergeWith } from 'es-toolkit';
import type { Config } from 'stylelint';
import cleanOrder from 'stylelint-config-clean-order';

export interface Options {
    /**
     * Determines how the final config is merged.
     * - `'assign'`: Shallow merge using `Object.assign`.
     * - `'es-toolkit-merge'`: Deep merge using `es-toolkit's mergeWith`; `extends` and `plugins` are appended, other arrays are replaced.
     *
     * @defaultValue 'es-toolkit-merge'
     */
    configOverrideMode?: 'assign' | 'es-toolkit-merge';

    /**
     * Whether to ignore at-rules used by utility-first frameworks
     * like Tailwind CSS, UnoCSS, etc. (e.g., `@apply`, `@screen`, `@utility`)
     *
     * @defaultValue true
     */
    ignoreUtilityAtRules?: boolean;

    /**
     * An optional custom Stylelint config to override the base configuration.
     * Will be merged using the method defined in `configOverrideMode`.
     */
    overrideConfig?: Config;
}

// Functions
const resolve = (id: string): string => fileURLToPath(import.meta.resolve(id));

export function createConfig(environment: 'html' | 'vue', options?: Options): Config {
    const extendConfigs = [resolve('stylelint-config-standard-scss')];
    if (environment === 'html') extendConfigs.push(resolve('stylelint-config-html'));
    else if (environment === 'vue') extendConfigs.push(resolve('stylelint-config-recommended-vue/scss'));

    extendConfigs.push(resolve('stylelint-config-clean-order'));

    const rules: Config['rules'] = {
        // clean-order replaces standard-scss's spacing rule and drops its `@else` exemption, so `} @else {` warns and `--fix` produces errors from the `scss/at-else-*` rules.
        'at-rule-empty-line-before': cleanOrder.rules['at-rule-empty-line-before'].map((value) => typeof value === 'string'
            ? value
            : {
                ...value,
                ignoreAtRules: ['else'],
            }),
        'plugin/declaration-block-no-ignored-properties': true,
        'scss/declaration-property-value-no-unknown': true,
        'scss/dimension-no-non-numeric-values': true,
        'scss/function-calculation-no-interpolation': true,
    };

    if (options?.ignoreUtilityAtRules !== false) {
        rules['scss/at-rule-no-unknown'] = [
            true,
            {
                ignoreAtRules: [
                    'apply',
                    'config',
                    'custom-variant',
                    'layer',
                    'plugin',
                    'reference',
                    'responsive',
                    'screen',
                    'source',
                    'tailwind',
                    'theme',
                    'utility',
                    'variant',
                    'variants',
                ],
            },
        ];
    }

    const baseConfig: Config = {
        extends: extendConfigs,
        plugins: [resolve('stylelint-declaration-block-no-ignored-properties')],
        reportInvalidScopeDisables: true,
        reportNeedlessDisables: true,
        rules,
    };

    if (options?.configOverrideMode === 'assign') return Object.assign(baseConfig, options.overrideConfig);
    return mergeWith(
        baseConfig,
        options?.overrideConfig ?? {},
        (target: unknown, source: unknown, key) => {
            if (key === 'extends' || key === 'plugins') {
                return [
                    target,
                    source,
                ].flat();
            }

            if (Array.isArray(source)) return source as unknown[];
        },
    );
}

export const html = createConfig('html');
export const vue = createConfig('vue');
