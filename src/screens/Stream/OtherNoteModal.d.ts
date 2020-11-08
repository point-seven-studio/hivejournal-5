export default class OtherNoteModal extends React.Component<any, any, any> {
    constructor(props: any);
    w: number | undefined;
    h: number | undefined;
    scaleAnimatedValue: Animated.Value | undefined;
    streamIconScaled: Animated.Value | undefined;
    singleScaled: Animated.Value | undefined;
    moonCloudAnimatedValue: Animated.Value | undefined;
    handlePressMoon: () => void;
    closeModal: () => void;
    _loadNotes: () => void;
    onPullNotes: () => void;
    selectNote: (item: any, isToggle: any) => void;
    onSetIndex: (index: any) => void;
    _renderItem: ({ item, index }: {
        item: any;
        index: any;
    }) => JSX.Element | null;
    onClose: () => void;
    onPressArrow: () => void;
    onSelectAlignType: (type: any) => void;
    onCloseModal: () => void;
    onShowStreams: (type: any) => void;
}
import React from "react";
import { Animated } from "react-native";
