export default class HorizontalStream extends React.Component<any, any, any> {
    constructor(props: any);
    mount: boolean | undefined;
    setItem: (index: any) => void;
    _setDimension: (index: any, width: any, height: any) => void;
    onFlipView: () => void;
    _renderItem: (item: any, index: any) => JSX.Element;
    onIndexChanged: (index: any) => void;
}
import React from "react";
