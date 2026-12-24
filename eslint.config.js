import js from '@eslint/js'
import { defineConfig } from 'eslint/config'
import globals from 'globals'
import hooks from 'eslint-plugin-react-hooks'

export default defineConfig([
  { ignores: ['dist/**', 'playwright-report/**', 'test-results/**', '.scratch/**'] },
  js.configs.recommended,
  {
    files: ['src/**/*.{js,jsx}'],
    extends: [hooks.configs.flat.recommended],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: { 'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z]' }] },
  },
  { files: ['*.js', 'tests/**/*.js', 'scripts/**/*.js'], languageOptions: { globals: { ...globals.node, ...globals.browser } } },
])
