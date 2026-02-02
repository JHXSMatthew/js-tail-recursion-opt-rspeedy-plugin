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
declare const plugin: import("unplugin").UnpluginInstance<unknown, boolean>;
export { plugin as default, plugin as pluginTailRecursion };
export type { TailRecursionPluginOptions };
//# sourceMappingURL=index.d.ts.map