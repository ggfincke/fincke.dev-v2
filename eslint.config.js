// eslint.config.js
// flat ESLint config w/ TypeScript, React, & Prettier

import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'
import prettier from 'eslint-plugin-prettier/recommended'
import localRules from './packages/eslint-config/rules/index.js'

const typeImportRules = {
  '@typescript-eslint/consistent-type-imports': [
    'error',
    {
      prefer: 'type-imports',
      disallowTypeAnnotations: true,
      fixStyle: 'separate-type-imports',
    },
  ],
}

// custom comment style rules
const commentRules = {
  'ggfincke/no-jsdoc-blocks': 'error',
  'ggfincke/file-header': 'error',
  'ggfincke/comment-style-guide': 'warn',
  'no-inline-comments': 'error',
}

const projectRules = {
  ...commentRules,
  // enforce type imports w/ verbatimModuleSyntax
  ...typeImportRules,
}

const baseTypeScriptExtends = [
  js.configs.recommended,
  tseslint.configs.recommended,
  prettier,
]

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['src/**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
      jsxA11y.flatConfigs.recommended,
      prettier,
    ],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    plugins: {
      ggfincke: localRules,
    },
    rules: {
      ...projectRules,
      // the preset only warns, & a warning never fails ci
      'react-hooks/exhaustive-deps': 'error',
      // allow tabIndex on non-interactive elements for tooltip keyboard access
      'jsx-a11y/no-noninteractive-tabindex': [
        'warn',
        { tags: [], roles: [], allowExpressionValues: true },
      ],
    },
  },
  {
    files: ['tests/**/*.ts'],
    extends: baseTypeScriptExtends,
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.node,
    },
    plugins: {
      ggfincke: localRules,
    },
    rules: projectRules,
  },
  {
    files: ['scripts/**/*.ts', 'vite.config.ts', 'vitest.config.ts'],
    extends: baseTypeScriptExtends,
    languageOptions: {
      ecmaVersion: 2023,
      globals: globals.node,
    },
    plugins: {
      ggfincke: localRules,
    },
    rules: projectRules,
  },
  {
    files: ['functions/**/*.ts'],
    extends: baseTypeScriptExtends,
    languageOptions: {
      ecmaVersion: 2023,
      globals: globals.serviceworker,
    },
    plugins: {
      ggfincke: localRules,
    },
    rules: {
      ...projectRules,
      // Pages Functions run on the Workers runtime, which has no Node builtins
      'no-restricted-imports': ['error', { patterns: ['node:*'] }],
    },
  },
  {
    files: ['eslint.config.js', 'packages/**/*.js'],
    extends: [js.configs.recommended, prettier],
    languageOptions: {
      ecmaVersion: 2023,
      globals: globals.node,
    },
    plugins: {
      ggfincke: localRules,
    },
    rules: commentRules,
  },
])
