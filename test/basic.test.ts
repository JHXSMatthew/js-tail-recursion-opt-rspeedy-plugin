import { describe, it, expect } from 'jest';
import { pluginTailRecursion } from '../src/index';

describe('js-tail-recursion-opt-rspeedy-plugin', () => {
  it('should create a valid rSpeedy plugin', () => {
    const plugin = pluginTailRecursion();
    expect(plugin).toBeDefined();
    expect(plugin.name).toBe('tail-recursion-opt');
  });

  it('should have correct transform methods', () => {
    const plugin = pluginTailRecursion();
    expect(typeof plugin.transformInclude).toBe('function');
    expect(typeof plugin.transform).toBe('function');
  });

  it('should include JS/TS files by default', () => {
    const plugin = pluginTailRecursion();
    expect(plugin.transformInclude!('/path/file.js')).toBe(true);
    expect(plugin.transformInclude!('/path/file.ts')).toBe(true);
    expect(plugin.transformInclude!('/path/file.jsx')).toBe(true);
    expect(plugin.transformInclude!('/path/file.tsx')).toBe(true);
    expect(plugin.transformInclude!('/node_modules/some-lib.js')).toBe(false);
  });
});