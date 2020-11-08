export default class OtherNotes extends React.Component<any, any, any> {
    constructor(props: any);
    get initialState(): {
        sizes: any[];
        hSpaces: any[];
        pageNum: number;
        loadingOtherNotes: boolean;
    };
    mount: boolean | undefined;
    _generateSizes: () => any[][];
    _loadNotes: () => void;
    onPullNotes: () => void;
    onRefreshNotes: () => void;
    selectNote: (item: any, isToggle: any) => void;
    _renderItem: ({ item, index }: {
        item: any;
        index: any;
    }) => JSX.Element | null;
}
import React from "react";
