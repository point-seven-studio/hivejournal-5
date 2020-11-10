module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  plugins: [
    '@typescript-eslint',
    'jest',
  ],
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:jest/recommended',
    'plugin:@typescript-eslint/recommended',
    '@react-native-community',
    'eslint-config-standard-with-typescript',
    'prettier',
    'prettier/@typescript-eslint',
  ],
};