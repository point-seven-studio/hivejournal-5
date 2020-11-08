export default Recorder;
declare class Recorder extends React.Component<any, any, any> {
    constructor(props: any);
    prepareRecordingPath: () => void;
    _stop: () => Promise<any>;
    _playStopSound: () => void;
    _playStartSound: () => void;
    _record: () => Promise<void>;
    _finishRecording: (didSucceed: any, filePath: any, fileSize: any) => void;
    strPadLeft(string: any, pad: any, length: any): string;
}
import React from "react";
