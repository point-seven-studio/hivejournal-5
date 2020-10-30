/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {Text, View} from 'react-native';

export default class DevNoteDetails extends React.Component {
  render() {
    const {note, note_id} = this.props;

    return (
      <View
        style={{
          marginVertical: 50,
          backgroundColor: '#ffffff',
          position: 'absolute',
          zIndex: 9999,
          minWidth: 60,
          maxWidth: 70,
          paddingLeft: 4,
          borderStyle: 'solid',
          borderColor: 'lightblue',
          borderWidth: 2,
          opacity: 0.5,
        }}>
        <Text
          style={{
            fontSize: 8,
          }}>
          {'\n'}
          {note.main_tag}
          {'\n'}
          {/* User: {note.user_id} | {note.screen_name} */}
          {note.screen_name.slice(0, 6)}
          {' (' + note_id.slice(note_id.length - 4) + ')'}
          {'\n'}
          View: {note.permissions.see}
          {'\n'}
          Read: {note.permissions.read}
          {'\n'}
        </Text>
      </View>
    );
  }
}
