export default class Root extends React.Component<any, any, any> {
    constructor(props: Readonly<any>);
    constructor(props: any, context?: any);
    eventEmitter: any;
    getToken(): Promise<void>;
    requestPermission(): Promise<void>;
    onMessageReceived: (message: any) => void;
    showAlert(remoteMessage: any): void;
}
import React from "react";
