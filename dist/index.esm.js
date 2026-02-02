import { createUnplugin } from 'unplugin';
import * as babel from '@babel/core';
import tailRecursionOptPlugin from 'js-tail-recursion-opt-plugin';

/**
 * Create a rSpeedy plugin for tail recursion optimization
 */
function createPlugin(options = {}) {
    const { onlyAnnotated = false, annotationTag = '@tail-recursion', debug = false, exclude = [/node_modules/], include = [/\.(js|ts|jsx|tsx|mjs|cjs)$/], } = options;
    return createUnplugin(() => ({
        name: 'tail-recursion-opt',
        enforce: 'pre', // Run before other transforms
        transformInclude(id) {
            // Check if file should be included
            if (exclude.some(pattern => pattern.test(id))) {
                return false;
            }
            return include.some(pattern => pattern.test(id));
        },
        transform(code, id) {
            try {
                // Configure Babel with our tail recursion plugin
                const babelOptions = {
                    plugins: [[
                            tailRecursionOptPlugin,
                            { onlyAnnotated, annotationTag, debug }
                        ]],
                    filename: id,
                    sourceMaps: true,
                    ast: false,
                    configFile: false,
                    babelrc: false,
                };
                const result = babel.transformSync(code, babelOptions);
                if (result?.code) {
                    if (debug) {
                        console.log(`[TailRecursionOptPlugin] Optimized ${id}`);
                    }
                    return {
                        code: result.code,
                        map: result.map || null,
                    };
                }
            }
            catch (error) {
                if (debug) {
                    console.warn(`[TailRecursionOptPlugin] Error processing ${id}:`, error.message);
                }
                // Return original code if transformation fails
            }
            return { code, map: null };
        },
    }));
}
const plugin = createPlugin();

export { plugin as default, plugin as pluginTailRecursion };
//# sourceMappingURL=index.esm.js.map
