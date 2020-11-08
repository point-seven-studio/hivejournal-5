export default class AudioPlayer extends React.Component<any, any, any> {
    sliderEditing: boolean;
    sound: any;
    _initSounder: () => void;
    timeout: NodeJS.Timeout | undefined;
    onSliderEditStart: () => void;
    onSliderEditEnd: () => void;
    onSliderEditing: (value: any) => void;
    play: () => Promise<void>;
    playComplete: (success: any) => void;
    pause: () => void;
    getAudioTimeString(seconds: any): string;
}
import React from "react";
