export default CommonActions;
declare namespace CommonActions {
    function reset(): {
        type: string;
    };
    function setAccessToken(value: any): {
        response: any;
        type: string;
    };
    function setUser(value: any): {
        response: any;
        type: string;
    };
    function setLastNote(value: any, id: any): {
        id: any;
        response: any;
        type: string;
    };
}
