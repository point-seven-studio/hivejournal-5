import React from 'react';
import {StyleSheet, Image} from 'react-native';
const ellipsesIcon = require('../../assets/icons/dots3.png');

// eslint-disable-next-line no-undef
export default TestImage = (props) => {
  // eslint-disable-next-line react/react-in-jsx-scope
  return <Image source={ellipsesIcon} style={styles.ellipsesIcon} />;
};

const styles = StyleSheet.create({
  ellipsesIcon: {
    height: 11,
    width: 43,
    resizeMode: 'contain',
    opacity: 1,
    tintColor: 'rgba(255,255,255,0.4)',
    zIndex: 9999999,
  },
});
