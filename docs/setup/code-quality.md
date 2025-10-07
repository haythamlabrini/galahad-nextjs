# Code Quality Setup Specification

**Project**: Next.js 15 Blog
**Version**: 1.0
**Last Updated**: 2025-10-07
**Status**: Ready for Implementation

---

## Table of Contents

1. [Overview](#overview)
2. [ESLint 9 Configuration](#eslint-9-configuration)
3. [Prettier Configuration](#prettier-configuration)
4. [Husky Git Hooks](#husky-git-hooks)
5. [Lint-Staged Configuration](#lint-staged-configuration)
6. [Commitlint Setup](#commitlint-setup)
7. [IDE Integration](#ide-integration)
8. [Scripts & Commands](#scripts--commands)
9. [Team Workflow](#team-workflow)
10. [CI/CD Integration](#cicd-integration)
11. [Common Issues & Solutions](#common-issues--solutions)
12. [Implementation Plan](#implementation-plan)

---

## Overview

### Current State

- ✅ Next.js 15 with App Router
- ✅ TypeScript 5.6 (strict mode enabled)
- ✅ Basic Next.js ESLint config
- ❌ No Prettier configuration
- ❌ No git hooks
- ❌ No commit message validation
- ❌ No automated formatting

### Target State

- ✅ ESLint 9 with flat config (modern)
- ✅ Prettier with Tailwind CSS sorting
- ✅ Pre-commit hooks with Husky
- ✅ Lint-staged for fast checks
- ✅ Conventional commits enforcement
- ✅ Zero warnings policy
- ✅ IDE auto-fix on save

### Benefits

- **Consistency**: Same code style across team
- **Quality**: Catch bugs before they reach production
- **Speed**: Auto-fix most issues on save
- **Accessibility**: Enforce WCAG standards
- **Best Practices**: Follow React/Next.js conventions

---

## ESLint 9 Configuration

### Why ESLint 9 Flat Config?

ESLint 9 introduces a new "flat config" format (`eslint.config.mjs`) that:

- Simplifies configuration (no more extends chains)
- Better TypeScript support
- Faster performance
- More intuitive rule overrides
- Better IDE integration

### Installation

```bash
pnpm add -D eslint@^9.0.0 \
  @eslint/js \
  typescript-eslint \
  @typescript-eslint/parser \
  @typescript-eslint/eslint-plugin \
  eslint-plugin-react \
  eslint-plugin-react-hooks \
  eslint-plugin-jsx-a11y \
  eslint-plugin-import \
  eslint-plugin-tailwindcss \
  eslint-config-next@^15.1.0
```

**Time Estimate**: 5 minutes

### Configuration File: `eslint.config.mjs`

```javascript
import { FlatCompat } from "@eslint/eslintrc";
import js from "@eslint/js";
import typescriptEslint from "@typescript-eslint/eslint-plugin";
import typescriptParser from "@typescript-eslint/parser";
import importPlugin from "eslint-plugin-import";
import jsxA11y from "eslint-plugin-jsx-a11y";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import tailwindcss from "eslint-plugin-tailwindcss";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

export default [
  // Base JavaScript recommended rules
  js.configs.recommended,

  // Next.js config (using compat for backwards compatibility)
  ...compat.extends("next/core-web-vitals"),

  // Global configuration
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "out/**",
      "build/**",
      "dist/**",
      "*.config.js",
      "*.config.mjs",
      "public/**",
    ],
  },

  // Main configuration for TypeScript/React files
  {
    files: ["**/*.{ts,tsx,js,jsx}"],
    plugins: {
      "@typescript-eslint": typescriptEslint,
      react: react,
      "react-hooks": reactHooks,
      "jsx-a11y": jsxA11y,
      import: importPlugin,
      tailwindcss: tailwindcss,
    },
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: {
          jsx: true,
        },
        project: "./tsconfig.json",
      },
      globals: {
        React: "readonly",
        JSX: "readonly",
      },
    },
    settings: {
      react: {
        version: "detect",
      },
      "import/resolver": {
        typescript: {
          alwaysTryTypes: true,
          project: "./tsconfig.json",
        },
      },
    },
    rules: {
      // ==========================================
      // TypeScript Rules
      // ==========================================
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/explicit-function-return-type": "off",
      "@typescript-eslint/explicit-module-boundary-types": "off",
      "@typescript-eslint/no-non-null-assertion": "warn",
      "@typescript-eslint/consistent-type-imports": [
        "error",
        {
          prefer: "type-imports",
          disallowTypeAnnotations: false,
        },
      ],
      "@typescript-eslint/no-inferrable-types": "error",
      "@typescript-eslint/no-unnecessary-type-assertion": "error",

      // ==========================================
      // React Rules
      // ==========================================
      "react/react-in-jsx-scope": "off", // Not needed in Next.js 13+
      "react/prop-types": "off", // Using TypeScript
      "react/jsx-no-target-blank": "error",
      "react/jsx-key": [
        "error",
        {
          checkFragmentShorthand: true,
          checkKeyMustBeforeSpread: true,
        },
      ],
      "react/self-closing-comp": "error",
      "react/jsx-curly-brace-presence": [
        "error",
        { props: "never", children: "never" },
      ],
      "react/jsx-boolean-value": ["error", "never"],
      "react/jsx-no-useless-fragment": "error",
      "react/jsx-pascal-case": "error",

      // ==========================================
      // React Hooks Rules
      // ==========================================
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",

      // ==========================================
      // Accessibility Rules (WCAG AA)
      // ==========================================
      "jsx-a11y/alt-text": "error",
      "jsx-a11y/anchor-is-valid": "error",
      "jsx-a11y/aria-props": "error",
      "jsx-a11y/aria-proptypes": "error",
      "jsx-a11y/aria-unsupported-elements": "error",
      "jsx-a11y/click-events-have-key-events": "warn",
      "jsx-a11y/heading-has-content": "error",
      "jsx-a11y/html-has-lang": "error",
      "jsx-a11y/img-redundant-alt": "error",
      "jsx-a11y/interactive-supports-focus": "warn",
      "jsx-a11y/label-has-associated-control": "error",
      "jsx-a11y/no-static-element-interactions": "warn",

      // ==========================================
      // Import Rules
      // ==========================================
      "import/order": [
        "error",
        {
          groups: [
            "builtin",
            "external",
            "internal",
            "parent",
            "sibling",
            "index",
          ],
          "newlines-between": "always",
          alphabetize: {
            order: "asc",
            caseInsensitive: true,
          },
        },
      ],
      "import/no-duplicates": "error",
      "import/no-unresolved": "error",
      "import/newline-after-import": "error",

      // ==========================================
      // Tailwind CSS Rules
      // ==========================================
      "tailwindcss/classnames-order": "warn",
      "tailwindcss/no-custom-classname": "off",
      "tailwindcss/no-contradicting-classname": "error",

      // ==========================================
      // General Best Practices
      // ==========================================
      "no-console": [
        "warn",
        {
          allow: ["warn", "error"],
        },
      ],
      "no-debugger": "error",
      "no-var": "error",
      "prefer-const": "error",
      "prefer-template": "error",
      "object-shorthand": "error",
      "no-nested-ternary": "warn",
      eqeqeq: ["error", "always"],
      curly: ["error", "all"],
      "no-multiple-empty-lines": [
        "error",
        {
          max: 1,
          maxEOF: 0,
        },
      ],
    },
  },

  // Specific overrides for test files (if added later)
  {
    files: ["**/*.test.{ts,tsx}", "**/*.spec.{ts,tsx}"],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "no-console": "off",
    },
  },

  // Specific overrides for config files
  {
    files: ["**/*.config.{js,mjs,ts}"],
    rules: {
      "import/no-anonymous-default-export": "off",
    },
  },
];
```

### Rule Explanations

#### TypeScript Rules

| Rule                                         | Purpose              | Example                                 |
| -------------------------------------------- | -------------------- | --------------------------------------- |
| `@typescript-eslint/no-unused-vars`          | Catch dead code      | Variables prefixed with `_` are ignored |
| `@typescript-eslint/consistent-type-imports` | Optimize bundle size | Use `import type { Post }` for types    |
| `@typescript-eslint/no-explicit-any`         | Improve type safety  | Warn when using `any` type              |

**Before:**

```typescript
import { Post } from "@/lib/posts"; // Runtime import
const _unused = "test"; // Error!
```

**After:**

```typescript
import type { Post } from "@/lib/posts"; // Type-only import
const _unused = "test"; // OK (prefixed with _)
```

#### React Rules

| Rule                             | Purpose                   | Example                                       |
| -------------------------------- | ------------------------- | --------------------------------------------- |
| `react/self-closing-comp`        | Cleaner JSX               | `<Component />` not `<Component></Component>` |
| `react/jsx-curly-brace-presence` | Remove unnecessary braces | `title="Hello"` not `title={"Hello"}`         |
| `react/jsx-key`                  | Prevent React warnings    | Require keys in lists                         |

**Before:**

```tsx
<div className="container"></div>
<Component title={"Hello"} />
{posts.map(post => <Post {...post} />)}
```

**After:**

```tsx
<div className="container" />
<Component title="Hello" />
{posts.map(post => <Post key={post.id} {...post} />)}
```

#### Import Rules

Enforces consistent import ordering:

**Before:**

```typescript
import { Post } from "@/lib/posts";
import { useState } from "react";
import fs from "fs";
import path from "path";
```

**After:**

```typescript
import fs from "fs";
import path from "path";

import { useState } from "react";

import { Post } from "@/lib/posts";
```

Order: Node built-ins → External packages → Internal modules

### Migration from Current Setup

1. **Backup current config** (if any exists)
2. **Create `eslint.config.mjs`** with the above content
3. **Remove old config files** (`.eslintrc.json`, `.eslintrc.js`)
4. **Update package.json** scripts (see Scripts section)
5. **Run initial lint**: `pnpm lint` (expect many errors initially)
6. **Run auto-fix**: `pnpm lint:fix` (fixes most issues)
7. **Manual fixes**: Address remaining errors

**Time Estimate**: 1-2 hours (initial setup + fixes)

---

## Prettier Configuration

### Why Prettier?

- **Zero config**: Works out of the box
- **Opinionated**: No debates about formatting
- **Fast**: Formats entire codebase in seconds
- **Integrates**: Works seamlessly with ESLint
- **Tailwind**: Automatic class sorting

### Installation

```bash
pnpm add -D prettier \
  prettier-plugin-tailwindcss \
  eslint-config-prettier
```

**Time Estimate**: 2 minutes

### Configuration File: `.prettierrc`

```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2,
  "useTabs": false,
  "arrowParens": "avoid",
  "endOfLine": "lf",
  "bracketSpacing": true,
  "jsxSingleQuote": false,
  "plugins": ["prettier-plugin-tailwindcss"],
  "tailwindConfig": "./tailwind.config.js",
  "tailwindFunctions": ["cn", "clsx"],
  "overrides": [
    {
      "files": "*.md",
      "options": {
        "printWidth": 100,
        "proseWrap": "always"
      }
    },
    {
      "files": "*.json",
      "options": {
        "printWidth": 120
      }
    }
  ]
}
```

### Configuration Rationale

| Option           | Value   | Reason                               |
| ---------------- | ------- | ------------------------------------ |
| `semi`           | `true`  | Industry standard, prevents ASI bugs |
| `singleQuote`    | `true`  | Cleaner JSX (fewer escapes)          |
| `printWidth`     | `80`    | Readable on split screens            |
| `tabWidth`       | `2`     | Matches TypeScript/React conventions |
| `arrowParens`    | `avoid` | Cleaner single-param arrows          |
| `tailwindConfig` | Path    | Ensures correct class order          |

### Prettier Ignore File: `.prettierignore`

```
# Dependencies
node_modules/

# Build outputs
.next/
out/
build/
dist/

# Cache
.cache/

# Logs
*.log

# Environment
.env*

# Package manager
pnpm-lock.yaml
package-lock.json
yarn.lock

# Generated files
*.min.js
*.min.css

# Public assets (already optimized)
public/

# Markdown (if you prefer manual formatting)
# *.md
```

### Tailwind Class Sorting

The `prettier-plugin-tailwindcss` automatically sorts classes:

**Before:**

```tsx
<div className="p-4 text-red-500 flex mt-2 bg-white">
```

**After:**

```tsx
<div className="mt-2 flex bg-white p-4 text-red-500">
```

Order: Layout → Flexbox → Spacing → Typography → Colors

### ESLint + Prettier Integration

Update `eslint.config.mjs` to disable conflicting rules:

```javascript
// Add to the imports
import eslintConfigPrettier from "eslint-config-prettier";

// Add as the last item in the export array
export default [
  // ... other configs
  eslintConfigPrettier, // MUST be last to override other configs
];
```

This disables ESLint rules that conflict with Prettier (spacing, semicolons, etc.).

**Time Estimate**: 30 minutes (setup + initial format)

---

## Husky Git Hooks

### Why Husky?

- **Enforce quality**: Can't commit bad code
- **Fast feedback**: Catch issues before CI
- **Team consistency**: Everyone uses same checks
- **Onboarding**: New devs get hooks automatically

### Installation

```bash
# Install Husky
pnpm add -D husky

# Initialize Husky (creates .husky directory)
pnpm exec husky init
```

**Time Estimate**: 5 minutes

### Pre-Commit Hook: `.husky/pre-commit`

```bash
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

echo "🔍 Running pre-commit checks..."

# Run lint-staged
pnpm lint-staged

# Check if there are any errors
if [ $? -ne 0 ]; then
  echo "❌ Pre-commit checks failed. Please fix errors and try again."
  exit 1
fi

echo "✅ Pre-commit checks passed!"
```

Make it executable:

```bash
chmod +x .husky/pre-commit
```

### Commit Message Hook: `.husky/commit-msg`

```bash
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

# Run commitlint
pnpm commitlint --edit $1
```

Make it executable:

```bash
chmod +x .husky/commit-msg
```

### Pre-Push Hook (Optional): `.husky/pre-push`

```bash
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

echo "🚀 Running pre-push checks..."

# Type check
echo "📝 Type checking..."
pnpm type-check

# Run tests (if you have them)
# echo "🧪 Running tests..."
# pnpm test

# Build check
echo "🏗️ Building..."
pnpm build

if [ $? -ne 0 ]; then
  echo "❌ Pre-push checks failed. Please fix and try again."
  exit 1
fi

echo "✅ Pre-push checks passed!"
```

Make it executable:

```bash
chmod +x .husky/pre-push
```

### Setup Script

Add to `package.json`:

```json
{
  "scripts": {
    "prepare": "husky"
  }
}
```

This runs automatically after `pnpm install`, ensuring all developers get hooks.

### Bypassing Hooks (Emergency Only)

```bash
# Skip pre-commit hook
git commit -m "fix: critical bug" --no-verify

# Skip pre-push hook
git push --no-verify
```

**⚠️ Use sparingly**: Only for hotfixes or CI failures blocking deployment.

**Time Estimate**: 15 minutes (setup + testing)

---

## Lint-Staged Configuration

### Why Lint-Staged?

- **Fast**: Only checks changed files (not entire codebase)
- **Smart**: Runs different commands for different file types
- **Efficient**: Parallel execution
- **Git-aware**: Only lints staged files

### Installation

```bash
pnpm add -D lint-staged
```

**Time Estimate**: 2 minutes

### Configuration File: `.lintstagedrc.json`

```json
{
  "*.{ts,tsx,js,jsx}": ["eslint --fix --max-warnings=0", "prettier --write"],
  "*.{json,md,mdx,css,html}": ["prettier --write"],
  "*.{ts,tsx}": ["bash -c 'pnpm type-check'"],
  "package.json": ["prettier --write"]
}
```

### How It Works

1. **Stage files**: `git add app/layout.tsx`
2. **Commit**: `git commit -m "feat: add header"`
3. **Husky triggers**: Runs pre-commit hook
4. **Lint-staged runs**:
   - ESLint auto-fix on `app/layout.tsx`
   - Prettier formats `app/layout.tsx`
   - TypeScript type-checks the file
5. **Auto-stages fixes**: Fixed code is automatically staged
6. **Commit completes**: If all checks pass

### Performance

| Scenario         | Without Lint-Staged         | With Lint-Staged     |
| ---------------- | --------------------------- | -------------------- |
| 1 file changed   | Lint entire codebase (~30s) | Lint 1 file (~2s)    |
| 5 files changed  | Lint entire codebase (~30s) | Lint 5 files (~5s)   |
| 20 files changed | Lint entire codebase (~30s) | Lint 20 files (~15s) |

### Alternative Configuration (Separate Type-Check)

If type-checking slows down commits, move it to pre-push:

**`.lintstagedrc.json` (Fast):**

```json
{
  "*.{ts,tsx,js,jsx}": ["eslint --fix --max-warnings=0", "prettier --write"],
  "*.{json,md,mdx,css,html}": ["prettier --write"]
}
```

Then rely on pre-push hook for type-checking.

**Time Estimate**: 10 minutes (setup + testing)

---

## Commitlint Setup

### Why Commitlint?

- **Consistency**: Standardized commit messages
- **Automation**: Generate changelogs automatically
- **History**: Clear project history
- **Semantic Versioning**: Enables automated releases

### Installation

```bash
pnpm add -D @commitlint/cli @commitlint/config-conventional
```

**Time Estimate**: 3 minutes

### Configuration File: `.commitlintrc.json`

```json
{
  "extends": ["@commitlint/config-conventional"],
  "rules": {
    "type-enum": [
      2,
      "always",
      [
        "feat",
        "fix",
        "docs",
        "style",
        "refactor",
        "perf",
        "test",
        "build",
        "ci",
        "chore",
        "revert"
      ]
    ],
    "type-case": [2, "always", "lower-case"],
    "type-empty": [2, "never"],
    "subject-empty": [2, "never"],
    "subject-case": [2, "never"],
    "subject-full-stop": [2, "never", "."],
    "header-max-length": [2, "always", 100],
    "body-leading-blank": [2, "always"],
    "body-max-line-length": [2, "always", 100],
    "footer-leading-blank": [2, "always"],
    "footer-max-line-length": [2, "always", 100]
  }
}
```

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Required:**

- `type`: Commit category
- `subject`: Brief description (imperative mood)

**Optional:**

- `scope`: Component/feature affected
- `body`: Detailed explanation
- `footer`: Breaking changes, issue references

### Commit Types

| Type       | Usage                        | Example                                     |
| ---------- | ---------------------------- | ------------------------------------------- |
| `feat`     | New feature                  | `feat(blog): add search functionality`      |
| `fix`      | Bug fix                      | `fix(theme): resolve dark mode toggle`      |
| `docs`     | Documentation                | `docs(readme): update setup instructions`   |
| `style`    | Formatting (no logic change) | `style(header): adjust spacing`             |
| `refactor` | Code restructuring           | `refactor(posts): extract utility function` |
| `perf`     | Performance improvement      | `perf(blog): optimize image loading`        |
| `test`     | Add/update tests             | `test(posts): add unit tests`               |
| `build`    | Build system changes         | `build: update dependencies`                |
| `ci`       | CI/CD changes                | `ci: add GitHub Actions workflow`           |
| `chore`    | Maintenance                  | `chore: update .gitignore`                  |
| `revert`   | Revert previous commit       | `revert: feat(blog): add search`            |

### Valid Commit Examples

```bash
# Feature (simple)
git commit -m "feat: add blog post search"

# Feature with scope
git commit -m "feat(blog): add tag filtering"

# Bug fix with body
git commit -m "fix(theme): resolve toggle state

The theme toggle was not persisting across page reloads.
Fixed by properly initializing next-themes provider."

# Breaking change (footer)
git commit -m "feat(api): update post data structure

BREAKING CHANGE: Post interface now requires 'tag' field"

# Multiple paragraphs
git commit -m "refactor(components): extract reusable utilities

Moved common logic from BlogList and PostItem into shared hooks.
This reduces duplication and improves maintainability.

Affected components:
- BlogList
- PostItem
- BlogSearch"
```

### Invalid Commit Examples

```bash
# ❌ No type
git commit -m "add search feature"

# ❌ Capitalized type
git commit -m "Feat: add search"

# ❌ Ends with period
git commit -m "feat: add search."

# ❌ Past tense
git commit -m "feat: added search"

# ❌ Too vague
git commit -m "fix: fix bug"

# ❌ Too long (>100 chars)
git commit -m "feat: add a really long commit message that exceeds the maximum allowed length..."
```

### Commitlint Error Messages

When validation fails:

```
⧗   input: Add search feature
✖   type must be one of [feat, fix, docs, ...] [type-enum]
✖   found 1 problems, 0 warnings
```

Fix: `git commit -m "feat: add search feature"`

**Time Estimate**: 15 minutes (setup + learning)

---

## IDE Integration

### VS Code Configuration

Create `.vscode/settings.json`:

```json
{
  // Editor
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.formatOnPaste": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit",
    "source.organizeImports": "never"
  },
  "editor.rulers": [80, 120],

  // ESLint
  "eslint.validate": [
    "javascript",
    "javascriptreact",
    "typescript",
    "typescriptreact"
  ],
  "eslint.format.enable": false,
  "eslint.lintTask.enable": true,

  // Prettier
  "prettier.enable": true,
  "prettier.requireConfig": true,

  // TypeScript
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true,
  "typescript.preferences.importModuleSpecifier": "relative",

  // Files
  "files.eol": "\n",
  "files.insertFinalNewline": true,
  "files.trimTrailingWhitespace": true,
  "files.exclude": {
    "**/.next": true,
    "**/node_modules": true
  },

  // Tailwind CSS
  "tailwindCSS.experimental.classRegex": [
    ["cn\\(([^)]*)\\)", "[\"'`]([^\"'`]*)[\"'`]"]
  ],
  "tailwindCSS.validate": true,
  "tailwindCSS.lint.cssConflict": "warning",
  "tailwindCSS.lint.invalidApply": "error",
  "tailwindCSS.lint.invalidScreen": "error",
  "tailwindCSS.lint.invalidVariant": "error"
}
```

### Required VS Code Extensions

Create `.vscode/extensions.json`:

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "styled-components.vscode-styled-components"
  ]
}
```

### Extension Configuration

#### ESLint Extension

1. Install: `dbaeumer.vscode-eslint`
2. Reload VS Code
3. Enable in workspace: Settings → ESLint → Enable

#### Prettier Extension

1. Install: `esbenp.prettier-vscode`
2. Set as default formatter: Settings → Default Formatter → Prettier
3. Enable format on save: Settings → Format On Save → ✓

#### Tailwind CSS IntelliSense

1. Install: `bradlc.vscode-tailwindcss`
2. Autocomplete should work immediately
3. Hover over classes for CSS preview

### Keyboard Shortcuts

Add to `.vscode/keybindings.json`:

```json
[
  {
    "key": "ctrl+shift+f",
    "command": "editor.action.formatDocument",
    "when": "editorTextFocus"
  },
  {
    "key": "ctrl+shift+e",
    "command": "eslint.executeAutofix",
    "when": "editorTextFocus"
  }
]
```

### WebStorm / IntelliJ IDEA

Settings → Languages & Frameworks:

1. **ESLint**
   - Enable: ✓ Automatic ESLint configuration
   - Run eslint --fix on save: ✓

2. **Prettier**
   - Enable: ✓ On code reformat
   - Run on save: ✓

3. **TypeScript**
   - Use TypeScript from: `node_modules/typescript`
   - Enable TypeScript Language Service: ✓

### Verifying IDE Setup

1. **Open a TypeScript file**
2. **Add an error**: `const unused = 'test';`
3. **Check squiggly line**: Should appear under `unused`
4. **Save file**: Should auto-fix (or show error if can't fix)
5. **Check Tailwind**: Type `className="p-` → autocomplete should work

**Time Estimate**: 20 minutes (per developer)

---

## Scripts & Commands

### Package.json Scripts

Update `package.json`:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",

    "lint": "eslint . --max-warnings=0",
    "lint:fix": "eslint . --fix --max-warnings=0",

    "format": "prettier --write .",
    "format:check": "prettier --check .",

    "type-check": "tsc --noEmit",

    "validate": "pnpm lint && pnpm format:check && pnpm type-check",
    "validate:fix": "pnpm lint:fix && pnpm format && pnpm type-check",

    "prepare": "husky",

    "clean": "rm -rf .next out node_modules/.cache"
  }
}
```

### Command Reference

| Command             | Purpose                  | When to Use                  |
| ------------------- | ------------------------ | ---------------------------- |
| `pnpm lint`         | Check for linting errors | Before committing, in CI     |
| `pnpm lint:fix`     | Auto-fix linting errors  | During development           |
| `pnpm format`       | Format all files         | Initial setup, big refactors |
| `pnpm format:check` | Check formatting         | In CI (no changes)           |
| `pnpm type-check`   | Check TypeScript types   | Before committing, in CI     |
| `pnpm validate`     | Run all checks           | Before pushing               |
| `pnpm validate:fix` | Run all checks + fix     | During development           |
| `pnpm clean`        | Clear caches             | When weird errors occur      |

### Usage Examples

#### Daily Development

```bash
# Make changes
vim app/layout.tsx

# Auto-fix and format
pnpm validate:fix

# Commit (hooks run automatically)
git add .
git commit -m "feat(layout): update header"
```

#### Before Opening PR

```bash
# Run full validation
pnpm validate

# If errors, fix them
pnpm validate:fix

# Final check
pnpm build

# Push
git push
```

#### Fixing Entire Codebase

```bash
# Initial setup or after adding new rules
pnpm lint:fix
pnpm format

# Check results
pnpm validate

# Commit all fixes
git add .
git commit -m "style: apply linting and formatting"
```

#### Bypassing Checks (Emergency)

```bash
# Skip hooks
git commit -m "fix: critical production bug" --no-verify
git push --no-verify

# But run checks after:
pnpm validate
```

**Time Estimate**: 5 minutes (setup scripts)

---

## Team Workflow

### New Developer Onboarding

#### Step 1: Clone Repository

```bash
git clone <repo-url>
cd blog
```

#### Step 2: Install Dependencies

```bash
pnpm install
```

This automatically:

- Installs all packages
- Sets up Husky hooks (via `prepare` script)
- Configures git hooks

#### Step 3: IDE Setup

1. Open project in VS Code
2. Install recommended extensions (prompt should appear)
3. Reload window
4. Verify auto-format on save works

#### Step 4: Verify Setup

```bash
# Should pass
pnpm validate

# Should fail (intentionally)
echo "const unused = 'test';" >> test.ts
pnpm lint
rm test.ts
```

#### Step 5: Make First Commit

```bash
# Create a test file
echo "console.log('hello');" > test.js

# Stage it
git add test.js

# Try to commit (hooks will run)
git commit -m "test: verify hooks work"

# Clean up
git reset HEAD~1
rm test.js
```

**Time Estimate**: 15 minutes (per developer)

### Daily Workflow

#### Making Changes

```bash
# 1. Create feature branch
git checkout -b feat/add-search

# 2. Make changes
vim components/BlogSearch.tsx

# 3. Save file (auto-format runs)

# 4. Check for errors
pnpm lint

# 5. Commit (hooks run automatically)
git add .
git commit -m "feat(blog): add search functionality"

# 6. Push
git push origin feat/add-search
```

#### Handling Lint Errors

**Auto-fixable:**

```bash
# Most issues can be auto-fixed
pnpm lint:fix
```

**Manual fixes:**

```bash
# Check errors
pnpm lint

# Example output:
# app/layout.tsx
#   12:7  error  'theme' is assigned but never used  @typescript-eslint/no-unused-vars

# Fix manually
vim app/layout.tsx  # Remove unused variable
```

#### Handling Commit Message Errors

```bash
# ❌ Invalid commit
git commit -m "Add search feature"

# Error:
# ⧗   input: Add search feature
# ✖   type must be one of [feat, fix, docs, ...] [type-enum]

# ✅ Fix and retry
git commit -m "feat: add search feature"
```

### Code Review Process

#### Before Requesting Review

```bash
# 1. Pull latest main
git checkout main
git pull origin main

# 2. Rebase feature branch
git checkout feat/add-search
git rebase main

# 3. Run full validation
pnpm validate

# 4. Run build
pnpm build

# 5. Push and open PR
git push origin feat/add-search --force-with-lease
```

#### Reviewer Checklist

- [ ] All CI checks pass (ESLint, Prettier, TypeScript)
- [ ] No `console.log` or `debugger` statements
- [ ] Proper TypeScript types (no `any`)
- [ ] Accessibility attributes present
- [ ] Conventional commit messages
- [ ] Tests added (if applicable)
- [ ] No unnecessary dependencies added

### Handling "Escape Hatches"

Sometimes you need to bypass checks:

#### Disabling ESLint for a Line

```typescript
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const data: any = JSON.parse(input);
```

**When to use:**

- Working with untyped third-party APIs
- Temporary workaround (add TODO comment)
- Genuinely need `any` type

**Never use for:**

- Avoiding fixing legitimate errors
- Silencing accessibility warnings without good reason

#### Disabling Prettier for a Block

```typescript
// prettier-ignore
const matrix = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];
```

**When to use:**

- Manual alignment improves readability
- ASCII art / formatted data structures

#### Skipping Commit Hooks

```bash
git commit -m "fix: critical bug" --no-verify
```

**When to use:**

- Production emergency
- Hotfix that needs to deploy immediately

**Always:**

- Create follow-up ticket to fix properly
- Run checks manually after deploying

**Time Estimate**: Ongoing (part of daily work)

---

## CI/CD Integration

### GitHub Actions Workflow

Create `.github/workflows/quality.yml`:

```yaml
name: Code Quality

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

jobs:
  quality:
    name: Code Quality Checks
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: "pnpm"

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Run ESLint
        run: pnpm lint

      - name: Check Prettier formatting
        run: pnpm format:check

      - name: TypeScript type check
        run: pnpm type-check

      - name: Build
        run: pnpm build

      - name: Upload build artifacts (on failure)
        if: failure()
        uses: actions/upload-artifact@v3
        with:
          name: build-artifacts
          path: .next/
          retention-days: 7

  commitlint:
    name: Validate Commit Messages
    runs-on: ubuntu-latest
    if: github.event_name == 'pull_request'

    steps:
      - name: Checkout code
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Setup pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: "pnpm"

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Validate commit messages
        run: |
          pnpm commitlint \
            --from ${{ github.event.pull_request.base.sha }} \
            --to ${{ github.event.pull_request.head.sha }} \
            --verbose
```

### Workflow Explanation

#### Triggers

- **Pull Requests**: Runs on all PRs targeting `main`
- **Pushes**: Runs on direct pushes to `main` (e.g., hotfixes)

#### Jobs

**1. Code Quality Checks**

- ✅ ESLint (with zero warnings policy)
- ✅ Prettier formatting validation
- ✅ TypeScript type checking
- ✅ Production build test
- ✅ Artifact upload on failure (for debugging)

**2. Commit Message Validation**

- ✅ Checks all commits in PR
- ✅ Enforces conventional commits
- ✅ Only runs on PRs (not direct pushes)

#### Zero Warnings Policy

The `--max-warnings=0` flag ensures:

- **No warnings** are tolerated in production
- **Team discipline** - warnings escalate to errors
- **Clean codebase** - no accumulation of tech debt

To enforce:

```json
// package.json
{
  "scripts": {
    "lint": "eslint . --max-warnings=0"
  }
}
```

### Branch Protection Rules

Configure on GitHub (Settings → Branches → Branch protection rules):

```
Branch name pattern: main

☑ Require a pull request before merging
  ☑ Require approvals (1)
  ☑ Dismiss stale PR approvals when new commits are pushed

☑ Require status checks to pass before merging
  ☑ Require branches to be up to date before merging
  Required status checks:
    ✓ Code Quality Checks
    ✓ Validate Commit Messages

☑ Require conversation resolution before merging

☑ Do not allow bypassing the above settings
```

### Vercel Integration

If deploying to Vercel, add environment variables:

1. **Vercel Dashboard** → Project Settings → Environment Variables
2. Add:
   ```
   ENABLE_ESLINT_DURING_BUILD=true
   ENABLE_TYPE_CHECKING_DURING_BUILD=true
   ```

This ensures Vercel fails builds on linting/type errors.

### Handling CI Failures

#### ESLint Failure

```
Error: app/layout.tsx
  12:7  error  'theme' is assigned but never used
```

**Fix:**

1. Pull latest code
2. Run `pnpm lint:fix` locally
3. Commit fix: `git commit -m "fix: remove unused variable"`
4. Push

#### Prettier Failure

```
Error: [warn] app/layout.tsx
[warn] Code style issues found in the above file(s).
```

**Fix:**

1. Run `pnpm format`
2. Commit: `git commit -m "style: apply prettier formatting"`
3. Push

#### Type Error

```
Error: app/layout.tsx(12,7): error TS2322:
Type 'string | undefined' is not assignable to type 'string'.
```

**Fix:**

1. Add proper type guard or assertion
2. Commit: `git commit -m "fix: add type guard for theme"`
3. Push

#### Commit Message Failure

```
Error: ⧗ input: Add search feature
✖ type must be one of [feat, fix, docs, ...]
```

**Fix:**

1. Rewrite commit message: `git rebase -i HEAD~1`
2. Change to: `feat: add search feature`
3. Force push: `git push --force-with-lease`

**Time Estimate**: 30 minutes (setup workflow)

---

## Common Issues & Solutions

### Issue 1: Prettier vs ESLint Conflicts

**Symptom:**

```
Error: Delete `␍` (prettier/prettier)
Error: Expected linebreak to be 'LF' but found 'CRLF' (linebreak-style)
```

**Cause:** ESLint and Prettier disagree on formatting.

**Solution:**

1. Ensure `eslint-config-prettier` is installed:

   ```bash
   pnpm add -D eslint-config-prettier
   ```

2. Add to `eslint.config.mjs`:

   ```javascript
   import eslintConfigPrettier from "eslint-config-prettier";

   export default [
     // ... other configs
     eslintConfigPrettier, // MUST be last
   ];
   ```

3. Format all files:
   ```bash
   pnpm format
   ```

### Issue 2: Import Order Conflicts

**Symptom:**

```
Error: Expected blank line between import groups (import/order)
```

**Cause:** ESLint `import/order` rule is fighting with Prettier or manual ordering.

**Solution:**

1. Let ESLint handle import ordering (not Prettier):

   ```javascript
   // eslint.config.mjs
   rules: {
     'import/order': [
       'error',
       {
         groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
         'newlines-between': 'always',
         alphabetize: { order: 'asc', caseInsensitive: true },
       },
     ],
   }
   ```

2. Auto-fix:
   ```bash
   pnpm lint:fix
   ```

### Issue 3: Accessibility Warnings

**Symptom:**

```
Warning: Visible, non-interactive elements with click handlers
must have at least one keyboard listener (jsx-a11y/click-events-have-key-events)
```

**Cause:** Click handler on `<div>` without keyboard support.

**Bad:**

```tsx
<div onClick={handleClick}>Click me</div>
```

**Good (Option 1 - Use Button):**

```tsx
<button onClick={handleClick}>Click me</button>
```

**Good (Option 2 - Add Keyboard Handler):**

```tsx
<div
  onClick={handleClick}
  onKeyDown={(e) => e.key === "Enter" && handleClick()}
  role="button"
  tabIndex={0}
>
  Click me
</div>
```

### Issue 4: TypeScript vs ESLint Errors

**Symptom:** Same error shown twice (once by TypeScript, once by ESLint).

**Example:**

```
TS Error: 'theme' is declared but never used
ESLint: 'theme' is assigned but never used (@typescript-eslint/no-unused-vars)
```

**Solution:** These are complementary, not duplicates.

- **TypeScript**: Compile-time checks
- **ESLint**: Linting + auto-fix

Keep both enabled. ESLint can auto-fix; TypeScript provides IDE integration.

### Issue 5: Husky Hooks Not Running

**Symptom:** Commits succeed without running lint checks.

**Cause:** Hooks not installed or not executable.

**Solution:**

1. Check hooks exist:

   ```bash
   ls -la .husky/
   ```

2. Make executable:

   ```bash
   chmod +x .husky/pre-commit
   chmod +x .husky/commit-msg
   chmod +x .husky/pre-push
   ```

3. Reinstall Husky:

   ```bash
   rm -rf .husky
   pnpm exec husky init
   ```

4. Verify:
   ```bash
   # Should fail
   git commit -m "test" --allow-empty
   ```

### Issue 6: Lint-Staged Slow Performance

**Symptom:** Pre-commit hook takes >30 seconds.

**Cause:** Running type-check on entire codebase (not just staged files).

**Solution:**

1. Remove type-check from `.lintstagedrc.json`:

   ```json
   {
     "*.{ts,tsx,js,jsx}": ["eslint --fix --max-warnings=0", "prettier --write"]
   }
   ```

2. Move type-check to pre-push:
   ```bash
   # .husky/pre-push
   pnpm type-check
   ```

This balances speed (fast commits) with safety (type-check before push).

### Issue 7: Cannot Commit (Too Many Errors)

**Symptom:** Pre-commit hook fails with 50+ errors.

**Cause:** Initial setup on existing codebase.

**Solution (One-Time):**

1. Bypass hooks to commit current state:

   ```bash
   git commit -m "chore: snapshot before quality tools" --no-verify
   ```

2. Fix all errors:

   ```bash
   pnpm lint:fix
   pnpm format
   ```

3. Commit fixes:

   ```bash
   git add .
   git commit -m "style: apply linting and formatting rules"
   ```

4. Hooks now work normally for future commits.

### Issue 8: Tailwind Class Order Changes

**Symptom:** Every commit shows changes to `className` order.

**Cause:** Prettier Tailwind plugin sorting classes.

**Solution:** This is expected and desired!

**Before:**

```tsx
<div className="p-4 text-red-500 flex mt-2">
```

**After:**

```tsx
<div className="mt-2 flex p-4 text-red-500">
```

The order follows Tailwind's recommended convention. Accept these changes.

### Issue 9: VSCode Not Auto-Fixing

**Symptom:** Errors shown, but not fixed on save.

**Cause:** ESLint extension not configured correctly.

**Solution:**

1. Check `.vscode/settings.json` exists with:

   ```json
   {
     "editor.codeActionsOnSave": {
       "source.fixAll.eslint": "explicit"
     }
   }
   ```

2. Restart VS Code

3. Open Output panel → ESLint → check for errors

4. If still broken, reinstall ESLint extension:
   - Uninstall `dbaeumer.vscode-eslint`
   - Reload VS Code
   - Reinstall extension

### Issue 10: Windows Line Ending Issues

**Symptom:**

```
Error: Delete `␍` (prettier/prettier)
```

**Cause:** Windows uses CRLF (`\r\n`); Unix uses LF (`\n`).

**Solution:**

1. Configure Git globally:

   ```bash
   git config --global core.autocrlf false
   git config --global core.eol lf
   ```

2. Configure editor:

   ```json
   // .vscode/settings.json
   {
     "files.eol": "\n"
   }
   ```

3. Fix existing files:

   ```bash
   # Install dos2unix (if needed)
   # macOS: brew install dos2unix
   # Windows: choco install dos2unix

   # Convert all files
   find . -type f -name "*.ts" -o -name "*.tsx" | xargs dos2unix
   ```

4. Commit:
   ```bash
   git add .
   git commit -m "fix: normalize line endings to LF"
   ```

---

## Implementation Plan

### Phase 1: ESLint + Prettier (Priority: High)

**Goal:** Establish baseline code quality standards.

**Tasks:**

1. ✅ Install ESLint 9 and plugins
2. ✅ Create `eslint.config.mjs`
3. ✅ Install Prettier and Tailwind plugin
4. ✅ Create `.prettierrc` and `.prettierignore`
5. ✅ Integrate Prettier with ESLint (`eslint-config-prettier`)
6. ✅ Run initial lint: `pnpm lint`
7. ✅ Fix auto-fixable errors: `pnpm lint:fix`
8. ✅ Format all files: `pnpm format`
9. ✅ Fix remaining errors manually
10. ✅ Commit: `git commit -m "chore: setup ESLint and Prettier"`

**Time Estimate:** 2-3 hours

**Success Criteria:**

- `pnpm lint` passes with 0 errors, 0 warnings
- `pnpm format:check` passes
- `pnpm type-check` passes

### Phase 2: Git Hooks (Priority: High)

**Goal:** Enforce quality standards on every commit.

**Tasks:**

1. ✅ Install Husky
2. ✅ Initialize Husky: `pnpm exec husky init`
3. ✅ Create pre-commit hook
4. ✅ Install lint-staged
5. ✅ Create `.lintstagedrc.json`
6. ✅ Install commitlint
7. ✅ Create `.commitlintrc.json`
8. ✅ Create commit-msg hook
9. ✅ Test hooks with dummy commit
10. ✅ Commit: `git commit -m "chore: setup git hooks"`

**Time Estimate:** 1 hour

**Success Criteria:**

- Invalid commits are rejected
- Pre-commit hook runs ESLint + Prettier
- Commit messages follow conventional format

### Phase 3: IDE Setup (Priority: Medium)

**Goal:** Streamline developer experience.

**Tasks:**

1. ✅ Create `.vscode/settings.json`
2. ✅ Create `.vscode/extensions.json`
3. ✅ Document setup instructions
4. ✅ Test with fresh VS Code window
5. ✅ Commit: `git commit -m "chore: add VS Code configuration"`

**Time Estimate:** 30 minutes

**Success Criteria:**

- Auto-fix on save works
- Tailwind autocomplete works
- No extension conflicts

### Phase 4: Team Rollout (Priority: Medium)

**Goal:** Onboard all developers.

**Tasks:**

1. ✅ Share this spec with team
2. ✅ Schedule 30-minute training session
3. ✅ Each dev follows onboarding steps
4. ✅ Verify hooks work for each dev
5. ✅ Address any issues

**Time Estimate:** 1 hour (per developer: 15 minutes)

**Success Criteria:**

- All devs have working setup
- No one blocked by tooling
- First commits follow conventions

### Phase 5: CI/CD Integration (Priority: Low)

**Goal:** Catch issues in automated pipelines.

**Tasks:**

1. ✅ Create `.github/workflows/quality.yml`
2. ✅ Test workflow on feature branch
3. ✅ Configure branch protection rules
4. ✅ Document CI process
5. ✅ Commit: `git commit -m "ci: add quality checks workflow"`

**Time Estimate:** 30 minutes

**Success Criteria:**

- CI runs on all PRs
- PRs blocked if checks fail
- Status badges show green

### Phase 6: Documentation & Training (Priority: Low)

**Goal:** Ensure long-term maintainability.

**Tasks:**

1. ✅ Update README with quality tools section
2. ✅ Document common errors and solutions
3. ✅ Create commit message examples
4. ✅ Record demo video (optional)
5. ✅ Commit: `git commit -m "docs: add quality tools documentation"`

**Time Estimate:** 1 hour

**Success Criteria:**

- Docs answer 80% of common questions
- New devs can self-onboard
- Team follows conventions consistently

### Total Time Estimate

| Phase                      | Time          |
| -------------------------- | ------------- |
| Phase 1: ESLint + Prettier | 2-3 hours     |
| Phase 2: Git Hooks         | 1 hour        |
| Phase 3: IDE Setup         | 30 minutes    |
| Phase 4: Team Rollout      | 1 hour        |
| Phase 5: CI/CD             | 30 minutes    |
| Phase 6: Documentation     | 1 hour        |
| **Total**                  | **6-7 hours** |

**Recommended Approach:** Implement Phase 1-2 immediately (Day 1), then Phases 3-6 over the next week.

---

## Rollback Procedures

### Emergency Rollback

If quality tools break production deployment:

```bash
# 1. Disable git hooks temporarily
mv .husky .husky.disabled

# 2. Commit fix without checks
git commit -m "fix: critical bug" --no-verify

# 3. Deploy

# 4. Re-enable hooks
mv .husky.disabled .husky

# 5. Fix underlying issue
pnpm validate:fix

# 6. Commit proper fix
git commit -m "fix: address linting errors"
```

### Partial Rollback

If specific tool causes issues:

**Remove ESLint:**

```bash
rm eslint.config.mjs
pnpm remove eslint @typescript-eslint/* eslint-plugin-*
# Update package.json to remove lint scripts
```

**Remove Prettier:**

```bash
rm .prettierrc .prettierignore
pnpm remove prettier prettier-plugin-*
# Update package.json to remove format scripts
```

**Remove Husky:**

```bash
rm -rf .husky
pnpm remove husky lint-staged
# Remove "prepare" script from package.json
```

**Remove Commitlint:**

```bash
rm .commitlintrc.json
rm .husky/commit-msg
pnpm remove @commitlint/*
```

### Full Rollback

Revert to pre-quality-tools state:

```bash
# 1. Find commit before quality tools
git log --oneline

# 2. Revert to that commit
git revert <commit-hash>..HEAD

# 3. Or reset (destructive)
git reset --hard <commit-hash>

# 4. Force push (if necessary)
git push --force-with-lease
```

---

## Maintenance & Updates

### Monthly Tasks

- [ ] Update dependencies:
  ```bash
  pnpm update eslint @typescript-eslint/* eslint-plugin-* prettier
  ```
- [ ] Review and update ESLint rules
- [ ] Check for deprecated rules in changelogs
- [ ] Test hooks still work after updates

### Quarterly Tasks

- [ ] Review code quality metrics
- [ ] Adjust rules based on team feedback
- [ ] Update this documentation
- [ ] Training session for new developers

### Monitoring

Track these metrics:

| Metric                    | Target | Tool           |
| ------------------------- | ------ | -------------- |
| Lint errors in PRs        | 0      | GitHub Actions |
| Formatting issues         | 0      | Prettier check |
| Type errors               | 0      | TypeScript     |
| Commit message compliance | 100%   | Commitlint     |
| Hook bypass frequency     | <5%    | Git logs       |

---

## Conclusion

This specification provides a complete, production-ready code quality setup for your Next.js 15 blog. By implementing these tools, you'll ensure:

✅ **Consistency**: Same code style across the entire team
✅ **Quality**: Catch bugs before they reach production
✅ **Accessibility**: Enforce WCAG standards automatically
✅ **Efficiency**: Auto-fix most issues without manual intervention
✅ **Maintainability**: Clean, well-formatted codebase

Follow the implementation plan to roll out these tools gradually, and refer to the troubleshooting section for common issues.

**Next Steps:**

1. Review this spec with the team
2. Implement Phase 1 (ESLint + Prettier)
3. Test thoroughly
4. Implement remaining phases
5. Update as needed based on team feedback

**Questions?** Refer to:

- [ESLint Documentation](https://eslint.org/docs/latest/)
- [Prettier Documentation](https://prettier.io/docs/)
- [Husky Documentation](https://typicode.github.io/husky/)
- [Commitlint Documentation](https://commitlint.js.org/)

---

**Document Version**: 1.0
**Last Updated**: 2025-10-07
**Author**: Development Team
**Status**: ✅ Ready for Implementation
