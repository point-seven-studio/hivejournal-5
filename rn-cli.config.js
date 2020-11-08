/* eslint-disable react-native/no-inline-styles */
/* jshint esversion: 8 */

module.exports = {
  getTransformModulePath() {
    return require.resolve('react-native-typescript-transformer');
  },
  getSourceExts() {
    return ['ts', 'tsx', 'js', 'jsx'];
  },
};
