import tsPlugin from '@typescript-eslint/eslint-plugin'
import tsParser from '@typescript-eslint/parser'
import eslintPluginAstro from 'eslint-plugin-astro'
import importPlugin from 'eslint-plugin-import'
import reactPlugin from 'eslint-plugin-react'
import globals from 'globals';
import useImageComponent from './eslint-rules/use-image-component'
import fixEmptySelectItemValue from './eslint-rules/fix-empty-select-item-value'

export default [
  ...eslintPluginAstro.configs.recommended,
  {
    ignores: ['node_modules', 'dist', '.astro'
  },
  {
    plugins: {
      react: reactPlugin,
      '@typescript-eslint': tsPlugin,
      'import': importPlugin,
      'custom': {
        rules: {
          'use-image-component': useImageComponent,
          'fix-empty-select-item-value': fixEmptySelectItemValue,
        },
      },
    },
    languageOptions: {
      parser: tsParser,



