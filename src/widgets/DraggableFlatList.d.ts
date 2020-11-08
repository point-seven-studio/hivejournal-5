export default SortableFlatList;
declare class SortableFlatList extends React.Component<any, any, any> {
    constructor(props: any);
    _moveAnim: Animated.Value;
    _offset: Animated.Value;
    _hoverAnim: Animated.AnimatedAddition;
    _spacerIndex: number;
    _pixels: any[];
    _measurements: any[];
    _scrollOffset: number;
    _containerSize: any;
    _containerOffset: any;
    _move: number;
    _hasMoved: boolean;
    _refs: any[];
    _additionalOffset: number;
    _androidStatusBarOffset: number;
    _releaseVal: any;
    _releaseAnim: any;
    _panResponder: import("react-native").PanResponderInstance;
    onReleaseAnimationEnd: () => void;
    getSortedList: (data: any, activeRow: any, spacerIndex: any) => any;
    animate: () => void;
    scroll: (scrollAmt: any, spacerIndex: any) => void;
    getSpacerIndex: (move: any, activeRow: any) => any;
    measureItem: (index: any) => void;
    move: (hoverComponent: any, index: any) => void;
    moveEnd: () => void;
    setRef: (index: any) => (ref: any) => void;
    renderItem: ({ item, index }: {
        item: any;
        index: any;
    }) => JSX.Element;
    renderHoverComponent: () => boolean;
    measureContainer: (ref: any) => void;
    keyExtractor: (item: any, index: any) => string;
    _flatList: FlatList<any> | null | undefined;
}
declare namespace SortableFlatList {
    namespace defaultProps {
        const scrollPercent: number;
        const scrollSpeed: number;
        const contentContainerStyle: {};
    }
}
import React from "react";
import { Animated } from "react-native";
import { FlatList } from "react-native";
