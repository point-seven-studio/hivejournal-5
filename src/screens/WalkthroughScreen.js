/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {StyleSheet, View, Text, Image, Div} from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';
import IonIcons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-community/async-storage';

const slides = [
  {
    key: '1',
    title: 'Title 1',
    text: 'Description.\nSay something cool',
    image: require('../../assets/walkthroughs/wt-test-img-1.png'),
    backgroundImage: require('../../assets/walkthroughs/wt-test-img-1.png'),
    // backgroundColor: '#59b2ab',
  },

  {
    key: '2',
    title: 'Title 2',
    text: 'Description.\nSay something cool',
    image: require('../../assets/walkthroughs/wt-test-img-2.png'),
    // backgroundColor: '#59b2ab',
  },

  // {
  //   key: '1',
  //   title: 'Title 1',
  //   text: 'Description.\nSay something cool',
  //   image: require('../../assets/icons/menu_select.png'),
  //   backgroundColor: '#59b2ab',
  // },
  // {
  //   key: '2',
  //   title: 'Title 2',
  //   text: 'Other cool stuff',
  //   image: require('../../assets/icons/feed_deselect.png'),
  //   backgroundColor: '#febe29',
  // },
  // {
  //   key: '3',
  //   title: 'Rocket guy',
  //   text: "I'm already out of descriptions\n\nLorem ipsum bla bla bla",
  //   image: require('../../assets/icons/home_select.png'),
  //   backgroundColor: '#22bcb5',
  // },
];

export default class WalkthroughScreen extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showRealApp: false,
    };
  }

  _renderItem = ({item}) => {
    return (
      <View>
        <Text style={styles.title}>{item.title}</Text>
        <Image source={item.image} style={styles.image} />
        <Text style={styles.text}>{item.text}</Text>
      </View>
    );
  };

  _renderNextButton = () => {
    return (
      <View style={styles.buttonCircle}>
        <IonIcons
          // name="md-arrow-round-forward"
          name="chevron-forward-circle"
          color="rgba(255, 255, 255, .9)"
          size={24}
          style={{backgroundColor: 'transparent'}}
        />
      </View>
    );
  };

  _renderDoneButton = () => {
    return (
      <View style={styles.buttonCircle}>
        <IonIcons
          name="md-checkmark"
          color="rgba(255, 255, 255, .9)"
          size={24}
          style={{backgroundColor: 'transparent'}}
        />
      </View>
    );
  };

  _onDone = () => {
    // User finished the introduction. Show real app through
    // navigation or simply by controlling state
    // this.setState({showRealApp: true});
    // AsyncStorage.setItem('WT_DONE', 'done');
    AsyncStorage.setItem('WT_DONE', 'true');
    this.props.navigation.navigate('TabScreen');
  };

  render() {
    // if (this.state.showRealApp) {
    //   // return <App />;
    //   return null;
    // } else {
    return (
      <AppIntroSlider
        renderItem={this._renderItem}
        slides={slides}
        data={slides}
        renderDoneButton={this._renderDoneButton}
        renderNextButton={this._renderNextButton}
        onDone={this._onDone}
      />
    );
    // }
  }
}

const styles = StyleSheet.create({
  buttonCircle: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(0, 0, 0, .2)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    // width: 320,
    width: 400,
    height: 750,
  },
  // divImage: {
  // backgroundImage: '../../assets/walkthroughs/wt-test-img-2.png',
  // backgroundImage: require('../../assets/icons/menu_select.png'),
  // },
});
