export default store;
declare const store: import('redux').Store<
  import('redux').CombinedState<{
    CommonReducer: any;
    MongoReducer: any;
    SettingReducer: any;
  }>,
  any
> & {
  dispatch: any;
};
