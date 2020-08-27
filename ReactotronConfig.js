import Reactotron from 'reactotron-react-native';
import { reactotronRedux } from 'reactotron-redux';
import AsyncStorage from '@react-native-community/async-storage';

// https://github.com/infinitered/reactotron/blob/master/docs/quick-start-react-native.md

const reactotron = Reactotron
  .setAsyncStorageHandler(AsyncStorage) // AsyncStorage would either come from `react-native` or `@react-native-community/async-storage` depending on where you get it from
  .configure({
    name: 'Hive Journal'
  })
  .use(reactotronRedux())
  .useReactNative() // add all built-in react native plugins
  .connect();


export default reactotron;
