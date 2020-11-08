export default SettingActions;
declare namespace SettingActions {
    function setSettings(type: any, value: any): {
        response: any;
        type: any;
    };
    function saveLocationError(error: any): {
        error: any;
        type: string;
    };
    function saveLocationSuccess(response: any): {
        response: any;
        type: string;
    };
    function saveLocations(cb: any): (dispatch: any) => void;
    function verifyError(error: any): {
        error: any;
        type: string;
    };
    function verifySuccess(response: any): {
        response: any;
        type: string;
    };
    function verify(cb: any): (dispatch: any) => void;
}
