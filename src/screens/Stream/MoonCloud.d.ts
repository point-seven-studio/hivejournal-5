export default class MoonCloud extends React.Component<any, any, any> {
    constructor(props: any);
    w: number | undefined;
    h: number | undefined;
    scaleAnimatedValue: Animated.Value | undefined;
    handlePress: () => void;
    onClose: () => void;
}
import React from "react";
import { Animated } from "react-native";
