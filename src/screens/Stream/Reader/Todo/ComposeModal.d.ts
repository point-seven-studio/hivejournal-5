export default class TodoComposeModal extends React.Component<any, any, any> {
    constructor(props: any);
    keyboardDidShowListener: import("react-native").EmitterSubscription | undefined;
    keyboardDidHideListener: import("react-native").EmitterSubscription | undefined;
    _keyboardDidShow: () => void;
    _keyboardDidHide: () => void;
    onInsertTag: (tag: any) => void;
    onChangeText: (text: any) => void;
    updateNewTags: () => void;
    onStar: () => void;
    onKeyPress: (e: any) => void;
    onDone: () => void;
    onCreate: () => void;
    _saveJournalTags: () => void;
    onUpdate: () => void;
    onPressArchive: () => void;
    handleArchive: () => void;
    noteTextInput: TextInput | null | undefined;
}
import React from "react";
import { TextInput } from "react-native";
