import js from '@eslint/js';
import globals from 'globals';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  {
    files: ['**/*.{js,mjs,cjs}'],
    plugins: { js },
    extends: ['js/recommended'],

    languageOptions: {
      globals: globals.node,
    },

    rules: {
      semi: ['error', 'always'], // exige ponto e vírgula
      quotes: ['error', 'single'], // aspas simples
      'no-trailing-spaces': 'error', // remove espaços no final
      indent: ['error', 2], // indentação de 2 espaços
      'comma-dangle': ['error', 'always-multiline'], // vírgula no final de objetos
      'no-unused-vars': 'warn', // alerta variáveis não usadas
      'no-console': 'off', // permite console.log
      eqeqeq: ['error', 'always'], // exige === ao invés de ==
      'arrow-spacing': 'error', // espaço em arrow functions
      'object-curly-spacing': ['error', 'always'], // espaço em objetos
      'array-bracket-spacing': ['error', 'never'], // espaço em arrays
    },
  },
]);

