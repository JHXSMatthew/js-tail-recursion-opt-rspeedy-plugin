# Publishing Instructions for js-tail-recursion-opt-rspeedy-plugin

## Overview
This document outlines the steps to properly publish the Lynx rSpeedy plugin for tail recursion optimization.

## What Was Created

### 1. Plugin Architecture
- **Package**: `js-tail-recursion-opt-rspeedy-plugin`
- **Purpose**: Integrate `js-tail-recursion-opt-plugin` with Lynx's rSpeedy build system
- **Technology**: Uses `unplugin` to wrap Babel plugin for cross-build-tool compatibility

### 2. Key Features
- Automatic tail recursion optimization for Lynx applications
- Zero runtime overhead (compile-time optimization)
- Works with JavaScript and TypeScript files
- Maintains source map support for debugging
- Configurable optimization behavior

### 3. Implementation Details
- Uses `unplugin` to create cross-platform plugin (supports rspack/rSpeedy)
- Wraps `js-tail-recursion-opt-plugin` with proper Babel configuration
- Includes TypeScript type definitions
- Properly handles file inclusion/exclusion patterns

## Publishing Steps

### Step 1: Create GitHub Repository
Since there may be network issues, create the repository manually:
1. Go to https://github.com/new
2. Create new repository named `js-tail-recursion-opt-rspeedy-plugin`
3. Set as Public
4. Add description: "Lynx rSpeedy plugin for automatic tail recursion optimization"

### Step 2: Push Code
```bash
cd ~/js-tail-recursion-opt-rspeedy-plugin
git remote add origin https://github.com/JHXSMatthew/js-tail-recursion-opt-rspeedy-plugin.git
git branch -M main
git push -u origin main
```

### Step 3: Create and Push Git Tag
```bash
git tag v1.0.0
git push origin v1.0.0
```

### Step 4: Publish to npm
```bash
npm login
npm publish
```

## Usage Instructions

### Installation
```bash
npm install js-tail-recursion-opt-rspeedy-plugin
```

### Configuration with Lynx rSpeedy
Configure in your `lynx.config.mjs`:

```javascript
import { defineConfig } from "@lynx-js/rspeedy";
import { pluginReactLynx } from "@lynx-js/react-rsbuild-plugin";
import { pluginTailRecursion } from "js-tail-recursion-opt-rspeedy-plugin";

export default defineConfig({
  source: {
    entry: "./index.tsx",
    alias: {
      "@components": "./components",
      "@assets": "./assets",
    },
  },
  plugins: [
    pluginReactLynx(),
    pluginTailRecursion({
      // Configuration options (all optional)
      onlyAnnotated: false,        // Only optimize functions with @tail-recursion annotation
      annotationTag: "@tail-recursion", // Custom annotation tag
      debug: false,                // Enable debug logging
      exclude: [/node_modules/],   // Files to exclude
      include: [/\.(js|ts|jsx|tsx)$/], // Files to include
    })
  ],
});
```

## Benefits for Lynx Applications
- **Performance**: Eliminate stack overflow crashes
- **Compatibility**: Works seamlessly with Lynx framework
- **Transparency**: No code changes required (unless using `onlyAnnotated`)
- **Debugging**: Full source map support maintained
- **Flexibility**: Configurable optimization behavior

## Technical Details
- Uses unplugin for maximum compatibility across build systems
- Integrates with rSpeedy's plugin architecture
- Preserves source maps for debugging
- Handles all JavaScript/TypeScript file types
- Provides flexible configuration options