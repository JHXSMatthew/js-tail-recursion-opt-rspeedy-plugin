import { createUnplugin } from 'unplugin';
import * as babel from '@babel/core';
import type { PluginItem } from '@babel/core';
import tailRecursionOptPlugin from 'js-tail-recursion-opt-plugin';

export interface TailRecursionPluginOptions {
  /**
   * Only optimize functions annotated with specific comment
   * @default false
   */
  onlyAnnotated?: boolean;
  
  /**
   * Annotation tag to look for when onlyAnnotated is true
   * @default "@tail-recursion"
   */
  annotationTag?: string;
  
  /**
   * Enable debug logging
   * @default false
   */
  debug?: boolean;
  
  /**
   * Files to exclude from optimization
   * @default [/node_modules/]
   */
  exclude?: RegExp[];
  
  /**
   * Files to include for optimization
   * @default [/\.(js|ts|jsx|tsx|mjs|cjs)$/]
   */
  include?: RegExp[];
}

/**
 * Create a rSpeedy plugin for tail recursion optimization
 */
function createPlugin(options: TailRecursionPluginOptions = {}) {
  const {
    onlyAnnotated = false,
    annotationTag = '@tail-recursion',
    debug = false,
    exclude = [/node_modules/],
    include = [/\.(js|ts|jsx|tsx|mjs|cjs)$/],
  } = options;

  return createUnplugin(() => ({
    name: 'tail-recursion-opt',
    enforce: 'pre', // Run before other transforms
    
    transformInclude(id: string) {
      // Check if file should be included
      if (exclude.some(pattern => pattern.test(id))) {
        return false;
      }
      
      return include.some(pattern => pattern.test(id));
    },
    
    transform(code: string, id: string) {
      try {
        // Configure Babel with our tail recursion plugin
        const babelOptions: babel.TransformOptions = {
          plugins: [[
            tailRecursionOptPlugin,
            { onlyAnnotated, annotationTag, debug }
          ]] as PluginItem[],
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
      } catch (error) {
        if (debug) {
          console.warn(`[TailRecursionOptPlugin] Error processing ${id}:`, (error as Error).message);
        }
        // Return original code if transformation fails
      }

      return { code, map: null };
    },
  }));
}

const plugin = createPlugin();

// Named exports
export { plugin as default, plugin as pluginTailRecursion };

// Type export
export type { TailRecursionPluginOptions };