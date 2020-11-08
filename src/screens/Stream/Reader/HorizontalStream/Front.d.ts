export default class Front extends React.Component<any, any, any> {
    constructor(props: any);
    _getAudioFiles: () => void;
    keyboardDidShowListener: import("react-native").EmitterSubscription | undefined;
    keyboardDidHideListener: import("react-native").EmitterSubscription | undefined;
    _keyboardDidShow: () => void;
    _keyboardDidHide: () => void;
    toggleEllipses: () => void;
    onTogglePermissionModal: () => void;
    onToggleImage: () => void;
    onToggleEdit: () => void;
    onDeleteImage: () => void;
    onToggleAudioModal: () => void;
    onSaveNote: () => void;
    onCancelInput: () => void;
    _getMainTag: (tagName: any) => string;
    onShowTagsModal: () => void;
    onSelectTag: (index: any) => void;
    onUploading: (uploading: any, progress: any) => void;
    onTryEdit: () => void;
    onToggleFontModal: () => void;
    onSetFontSize: () => void;
    onSetFont: () => void;
    noteTextInput: TextInput | null | undefined;
}
import React from "react";
import { TextInput } from "react-native";
