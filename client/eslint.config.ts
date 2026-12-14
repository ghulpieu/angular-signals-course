// @ts-check
import eslint from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';
import angular from 'angular-eslint';
import eslintConfigPrettier from 'eslint-config-prettier';

export default defineConfig([
  // Global ignore patterns (actually ignores directories and not just files)
  globalIgnores(['dist/', 'build/', 'coverage/']),

  // Base ESLint recommended rules (apply to all files implicityly by default)
  eslint.configs.recommended,

  // Typescript specific configuration (applies only to .ts files)
  {
    files: ['**/*.ts'],
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.recommended,
      ...tseslint.configs.stylistic,
      ...angular.configs.tsRecommended,
    ],
    languageOptions: {
      parserOptions: {
        projectService: {
          allowDefaultProject: ['eslint.config.ts'],
          defaultProject: 'tsconfig.json',
        },
      },
    },
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: [],
          style: 'camelCase',
        },
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: [],
          style: 'kebab-case',
        },
      ],

      // Angular best practices (Angular Architects)
      //

      '@angular-eslint/no-empty-lifecycle-method': 'warn',
      '@angular-eslint/prefer-on-push-component-change-detection': 'warn',
      '@angular-eslint/prefer-output-readonly': 'warn',
      '@angular-eslint/prefer-signals': 'warn',
      '@angular-eslint/prefer-standalone': 'warn',

      // TypeScript best practices (Angular Architects)
      //

      '@typescript-eslint/array-type': ['warn'],
      '@typescript-eslint/consistent-indexed-object-style': 'off',
      '@typescript-eslint/consistent-type-assertions': 'warn',
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
      '@typescript-eslint/explicit-function-return-type': 'error',
      '@typescript-eslint/explicit-member-accessibility': [
        'error',
        {
          accessibility: 'no-public',
        },
      ],
      '@typescript-eslint/no-empty-function': 'warn',
      '@typescript-eslint/no-empty-interface': 'error',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-inferrable-types': 'warn',
      '@typescript-eslint/no-shadow': 'warn',

      // My custom Angular Typescript rules here
      //

      // Enforce naming conventions
      '@typescript-eslint/naming-convention': [
        'error',
        // Interfaces must start with an 'I'
        { selector: 'interface', format: ['PascalCase'], prefix: ['I'] },
        // Types must be in PascalCase
        { selector: 'typeAlias', format: ['PascalCase'] },
        // Constants must be UPPER_CASE or camelCase
        {
          selector: 'variable',
          modifiers: ['const'],
          format: ['camelCase', 'UPPER_CASE'],
        },
      ],

      // Ignore unused Angular variables starting with '_'
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],

      // Sort Angular access modifiers that control class properties and methods
      '@typescript-eslint/member-ordering': [
        'error',
        {
          default: {
            memberTypes: [
              'private-decorated-field',
              'protected-decorated-field',
              'public-decorated-field',
              'private-static-field',
              'protected-static-field',
              'public-static-field',
              'private-instance-field',
              'protected-instance-field',
              'public-instance-field',
              'static-field',
              'private-field',
              'protected-field',
              'public-field',
              'constructor',
              'private-static-method',
              'protected-static-method',
              'public-static-method',
              'private-method',
              'protected-method',
              'public-method',
            ],
          },
        },
      ],
    
      // Add any custom , non-Angular Typescript rules here
      //

      // Prevent floating promises (common async bug)
      '@typescript-eslint/no-floating-promises': 'error',

      // Require await in async functions (catches mistakes)
      '@typescript-eslint/require-await': 'error',

      // Ban @ts-ignore without explanation
      '@typescript-eslint/ban-ts-comment': [
        'error',
        { 'ts-ignore': 'allow-with-description', minimumDescriptionLength: 10 },
      ],

      // Javascript best practices (Angular Architects)
      //

      eqeqeq: 'error',
      complexity: ['error', 20],
      curly: 'error',
      'guard-for-in': 'error',
      'max-classes-per-file': ['error', 1],
      'max-len': [
        'warn',
        {
          code: 100,
          comments: 120,
        },
      ],
      'max-lines': ['error', 400], // my favorite rule to keep files small
      'no-bitwise': 'error',
      'no-console': 'off',
      'no-new-wrappers': 'error',
      'no-useless-concat': 'error',
      'no-var': 'error',
      'no-restricted-syntax': 'off',
      'no-shadow': 'error',
      'one-var': ['error', 'never'],
      'prefer-arrow-callback': 'error',
      'prefer-const': 'error',

      // Security
      //

      'no-eval': 'error',
      'no-implied-eval': 'error',
    },
  },
  {
    files: ['**/*.html'],
    extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
    rules: {
      // Angular template best practices (Angular Architects)
      '@angular-eslint/template/attributes-order': [
        'error',
        {
          alphabetical: true,
          order: [
            'STRUCTURAL_DIRECTIVE', // deprecated, use @if and @for instead
            'TEMPLATE_REFERENCE', // e.g. `<input #inputRef>`
            'ATTRIBUTE_BINDING', // e.g. `<input required>`, `id="3"`
            'INPUT_BINDING', // e.g. `[id]="3"`, `[attr.colspan]="colspan"`,
            'TWO_WAY_BINDING', // e.g. `[(id)]="id"`,
            'OUTPUT_BINDING', // e.g. `(idChange)="handleChange()"`,
          ],
        },
      ],
      '@angular-eslint/template/button-has-type': 'warn',
      '@angular-eslint/template/cyclomatic-complexity': ['warn', { maxComplexity: 10 }],
      '@angular-eslint/template/eqeqeq': 'error',
      '@angular-eslint/template/prefer-control-flow': 'error',
      '@angular-eslint/template/prefer-ngsrc': 'off',
      'no-restricted-syntax': [
        'warn',
        {
          // Matches static src="..." unless it ends with .svg (or has query params after .svg)
          selector:
            'Element[name="img"] > TextAttribute[name="src"][value!=/\\.svg(\\?.*)?$/i][value!=/^data:/i]',
          message:
            'Use ngSrc instead of src on <img> elements for non-SVG images.',
        },
        {
          // Matches dynamic [src]="..." unless the expression contains .svg
          selector:
            'Element[name="img"] > BoundAttribute[name="src"][value.source!=/\\.svg/i]',
          message:
            'Use [ngSrc] instead of [src] on <img> elements for non-SVG images.',
        },
      ],
      '@angular-eslint/template/prefer-self-closing-tags': 'warn',
      '@angular-eslint/template/use-track-by-function': 'warn',
    },
  },

  // MUST be last to turn off conflicting stylistic rules
  eslintConfigPrettier,
]);
