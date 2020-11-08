export default class ToDoReader extends React.Component<any, any, any> {
    constructor(props: any);
    animatedRightMargin: Animated.Value;
    mounted: boolean | undefined;
    _firstLoad: () => void;
    _handleAppStateChange: (nextAppState: any) => void;
    _setBackground: () => void;
    _loadAll: () => void;
    _setupLists: (props: any) => any[][];
    _reloadLists: () => void;
    _updateTodayWidget: (lists: any) => void;
    _getParam: (note: any) => {
        background_image: any;
        color: any;
        starred: any;
        completed: any;
    };
    onStar: (item: any, value: any) => void;
    onComplete: (item: any) => void;
    toggleComposeModal: () => void;
    onToggleFilter: () => void;
    onHandleFilter: (options: any) => void;
    onEdit: (item: any) => void;
    renderItem: ({ item, drag }: {
        item: any;
        drag: any;
    }) => JSX.Element;
    renderNotItem: ({ item, drag }: {
        item: any;
        drag: any;
    }) => JSX.Element;
    _filterItems: (item: any) => boolean;
    setStarredData: (data: any) => void;
    setNotStarredData: (data: any) => void;
    _updateSort: () => void;
    onCreate: (args: any) => void;
    onArchive: (args: any) => void;
    _reloadNotesList: (isUpdate: any) => void;
    onUpdate: (selectedNote: any, item: any) => void;
}
import React from "react";
import { Animated } from "react-native";
