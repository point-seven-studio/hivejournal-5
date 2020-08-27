import { createStore, applyMiddleware } from 'redux';
// import logger from 'redux-logger';
import rootReducer from './reducers';
// import thunk from 'redux-thunk';
import Reactotron from '../ReactotronConfig'

// const createStoreWithMW = applyMiddleware(logger, thunk)(createStore);
const store = createStore(rootReducer, Reactotron.createEnhancer())

export default store;
