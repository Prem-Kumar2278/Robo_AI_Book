module.exports = {
  root: true,
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:import/errors',
    'plugin:import/warnings',
  ],
  env: {
    node: true,
    browser: true,
  },
  settings: {
    react: {
      version: 'detect',
    },
  },
  rules: {
    'react/react-in-jsx-scope': 'off', // Not needed for Docusaurus
    'react/prop-types': 'off', // Docusaurus doesn't require prop-types
    'import/order': [
      'error',
      {
        groups: [
          'builtin',
          'external',
          'internal',
          'parent',
          'sibling',
          'index',
        ],
        alphabetize: {
          order: 'asc',
        },
      },
    ],
  },
  overrides: [
    {
      files: ['*.js', '*.jsx'],
      env: {
        browser: true,
        node: true,
        es6: true,
      },
      ecmaFeatures: {
        jsx: true,
      },
      ecmaVersion: 2020,
    },
  ],
};