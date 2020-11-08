export default Utils;
declare namespace Utils {
    function encrypt(str: any): any;
    function decrypt(str: any): any;
    function btoa(input: any): string;
    function shuffle(len: any): any[];
    function arrayRange(start: any, len: any): any[];
    function nowUTC(props: any): any;
    function toUTC(dt: any): string;
    function nowTimezone(props: any): string;
    function toTimezone(dt: any, tz: any): string;
    function nowMoment(props: any): moment.Moment;
    function format(dt: any): any;
    function capitalize(str: any): any;
    function getTags(text: any): any;
    function getWords(text: any): any;
    function initSpotify(cb: any): Promise<void>;
    function initSpotify(cb: any): Promise<void>;
    function moveInArray(arr: any, oldIndex: any, newIndex: any): any;
    function getRandomInt(min: any, max: any): any;
    function getTimes(): {
        label: string;
        value: string;
    }[];
    function getIdealBedTime(wakeTime: any, sleepAmount: any): string;
    function getMoonPhase(year: any, month: any, day: any): number;
    function getDiffHours(startTime: any, endTime: any): number;
    function nativeBaseDoesHeaderCorrectlyAlready(): boolean;
    function saveFailedQueue(service: any, note: any): void;
    function getFlowPastHours(timeSinceLastFlowEntry: any): number;
    function getFlowBorder(flowJourney: any): number;
    function getFlowCloudsOpacity(flowJourney: any): number;
    function trackScreenView(screen: any): void;
    function trackEvent(action: any, name: any): void;
    function getClientHeight(): number;
    function getInsetBottom(): number;
    function getInsetTop(): number;
}
import moment from "moment-timezone";
