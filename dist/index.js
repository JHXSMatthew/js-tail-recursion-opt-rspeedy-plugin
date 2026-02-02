'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var unplugin = require('unplugin');
var babel = require('@babel/core');
var tailRecursionOptPlugin = require('js-tail-recursion-opt-plugin');

function _interopNamespaceDefault(e) {
    var n = Object.create(null);
    if (e) {
        Object.keys(e).forEach(function (k) {
            if (k !== 'default') {
                var d = Object.getOwnPropertyDescriptor(e, k);
                Object.defineProperty(n, k, d.get ? d : {
                    enumerable: true,
                    get: function () { return e[k]; }
                });
            }
        });
    }
    n.default = e;
    return Object.freeze(n);
}

var babel__namespace = /*#__PURE__*/_interopNamespaceDefault(babel);

/**
 * Create a rSpeedy plugin for tail recursion optimization
 */
function createPlugin(options = {}) {
    const { onlyAnnotated = false, annotationTag = '@tail-recursion', debug = false, exclude = [/node_modules/], include = [/\.(js|ts|jsx|tsx|mjs|cjs)$/], } = options;
    return unplugin.createUnplugin(() => ({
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
                const result = babel__namespace.transformSync(code, babelOptions);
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

exports.default = plugin;
exports.pluginTailRecursion = plugin;
//# sourceMappingURL=index.js.map
