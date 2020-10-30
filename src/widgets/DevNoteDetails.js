import React from 'react';
import { StyleSheet, Image } from 'react-native';

// eslint-disable-next-line no-undef
export default (DevNoteDetails = props => {
  // eslint-disable-next-line react/react-in-jsx-scope
  return
  <View style={{
    marginVertical: 50,
    backgroundColor: "#ffffff",
    position: "absolute",
    zIndex: 9999,
    minWidth: 60,
    maxWidth: 70,
    paddingLeft: 4,
    borderStyle: "solid",
    borderColor: "lightblue",
    borderWidth: 2,
    opacity: 0.5
  }}>
    <Text style={{
      fontSize: 8
    }}>
      {"\n"}
      {this.props.note.main_tag}
      {"\n"}
      {/* User: {note.user_id} | {note.screen_name} */}
      {this.props.note.screen_name.slice(0, 6)}
      {" (" + this.props.note_id.slice(this.props.note_id.length - 4) + ")"}
      {"\n"}
      View: {this.props.note.permissions.see}
      {"\n"}
      Read: {this.props.note.permissions.read}
      {"\n"}
    </Text>
  </View>
    ;

});

// const styles = StyleSheet.create({
//   ellipsesIcon: {
//     height: 11,
//     width: 43,
//     resizeMode: 'contain',
//     opacity: 1,
//     tintColor: 'rgba(255,255,255,0.4)',
//   },
// });
