/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import AsyncStorage from '@react-native-community/async-storage';
import {View} from 'react-native';

export default class InitialScreen extends React.Component {
  UNSAFE_componentWillMount() {
    // AsyncStorage.removeItem('WT_DONE');

    AsyncStorage.getItem('WT_DONE', (_err, done) => {
      // AsyncStorage.removeItem('FROM_SETTINGS');
      // AsyncStorage.setItem('WT_DONE', true);
      if (done) {
        // AsyncStorage.removeItem('WT_DONE');
        this.props.navigation.navigate('TabScreen');
      } else {
        // this.props.navigation.navigate('TabScreen');
        this.props.navigation.navigate('WalkthroughScreen');
      }
    });
  }

  render() {
    return null;
    // return <View style={{flex: 1, backgroundColor: 'black'}} />;
  }
}
