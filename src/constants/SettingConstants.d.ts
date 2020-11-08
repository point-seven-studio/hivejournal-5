export const SECRET_KEY: string;
export const SET_SPOTIFY_ENABLED: string;
export const SET_TONE_ENABLED: string;
export const SET_PERSONALITY_ENABLED: string;
export const SET_LOCATION: string;
export const SET_STREAM_FONT: string;
export const SET_FONT_SIZE: string;
export const SET_TONE_PACK: string;
export const SET_TIMEZONE: string;
export const SET_3Q_JOURNEY_ENABLED: string;
export const SET_GUIDE: string;
export const SET_SNOOZE_TIME: string;
export const SET_3Q_OVERRIDES_ENABLED: string;
export const SET_Q3_SAVE_PERIOD: string;
export const SET_OVERRIDE_SYSTEM_TIME: string;
export const SET_TEMP_SYSTEM_DATETIME: string;
export const SET_THREE_THINGS_SAVED: string;
export const SET_CLOUDS_START_TIME: string;
export const SET_CLOUDS_MULTIPLIER: string;
export const SET_RESET: string;
export const SET_RESTORE: string;
export const SET_HOPE: string;
export const SET_ENERGY: string;
export const SET_FLOW_LABELS: string;
export const SET_FLOW_DESCRIPTION_PACK: string;
export const SET_REST_UP_JOURNEY: string;
export const SET_FLOW_JOURNEY: string;
export const SET_PASSCODE: string;
export const SET_NOTE_VISIBILITY: string;
export const SET_DEPTH_SIZE: string;
export const SET_SCREEN_NAME: string;
export const SET_DOORWAY: string;
export const SET_GENERAL_PREFERENCES: string;
export const SET_TAGS: string;
export const SAVE_LOCATIONS_SUCCESS: string;
export const SAVE_LOCATIONS_ERROR: string;
export const SET_FCM_TOKEN: string;
export const SET_SELECTED_FONT: string;
export const SET_USER: string;
export const SET_PROFILES: string;
export const SET_QTY_TOTAL_UNIQUE_DAYS: string;
export const SET_LAST_NOTE_SAVED_DATE: string;
export const SET_RATINGS: string;
export const VERIFY_SUCCESS: string;
export const VERIFY_ERROR: string;
export const MIN_WORDS: number;
export const MAX_WORDS: number;
export const TONE_PACKS: {
    'animals-1': {
        anger: any;
        joy: any;
        tentative: any;
        sadness: any;
        confident: any;
        analytical: any;
        fear: any;
    };
    'origami-1': {
        anger: any;
        joy: any;
        tentative: any;
        sadness: any;
        confident: any;
        analytical: any;
        fear: any;
    };
};
export const JIMMY_SCHEDULER_INTERVAL: number;
export const THREE_QUESTIONS_DUE_END_TIME: string;
export namespace Q3_SAVE_PERIOD {
    const start: string;
    const end: string;
}
export const SNOOZE_TIME: string;
export const CLOUDS_START_TIME: string;
export const CLOUDS_MULTIPLIER: number;
export const SELECT_TONE_PACKS: {
    label: string;
    value: string;
}[];
export const FLOW_DESCRIPTION_PACKS: {
    energy: {
        name: string;
        ratingMin: number;
        ratingMax: number;
        descriptionText: string;
    }[];
    hope: {
        name: string;
        ratingMin: number;
        ratingMax: number;
        descriptionText: string;
    }[];
}[];
export const HOPE_LABELS: string[];
export const ENERGY_LABELS: string[];
export const HOW_SLEEP: string[];
export const SELECT_VISIBLE_USERS: {
    label: string;
    value: string;
}[];
export const spacingHorizontalMin: number;
export const spacingHorizontalMax: number;
export const verticalPositionMin: number;
export const verticalPositionMax: number;
export const sizeAtVerticalMin: number;
export const sizeAtVerticalMax: number;
export namespace defaultDepthSize {
    const enabled: boolean;
    const hSpace: number[];
    const vPosition: number[];
    const vSize: number[];
}
export namespace defaultFlowJourney {
    const cloudsStartAfterHours: number;
    const cloudsFullAfterHours: number;
}
export const MOON_PHASE: string[];
export const SELECT_DOORWAYS: {
    label: string;
    value: number;
}[];
