export default SettingReducer;
declare function SettingReducer(state: {
    screenName: string;
    spotifyEnabled: boolean;
    toneEnabled: boolean;
    personalityEnabled: boolean;
    streamFont: string;
    tonePack: string;
    location: string;
    fontSize: number;
    locations: never[];
    timezone: string;
    snoozeTime: string;
    cloudsStartTime: string;
    cloudsMultiplier: number;
    q3SavePeriod: {
        start: string;
        end: string;
    };
    overrideSystemTime: boolean;
    tempSystemDateTime: null;
    lastSavedTime: null;
    threeQOverridesEnabled: boolean;
    threeQJourneyEnabled: boolean;
    guide: string;
    hope: number;
    energy: number;
    flowLabels: {
        hope: string;
        energy: string;
    };
    flowDescriptionPack: number;
    restUpJourney: {
        enabled: boolean;
        checkInAt: number;
        guide: string;
        lastSavedTime: null;
        sleepAmount: number;
        wakeTime: string;
    };
    flowJourney: {
        enabled: boolean;
        override: boolean;
        cloudsMultiplier: number;
        timeSinceLastFlowEntry: null;
        cloudsStartAfterHours: number;
        cloudsFullAfterHours: number;
    };
    passcode: {
        enabled: boolean;
        number: string;
        after: number;
        locked: boolean;
        journalLocked: boolean;
        flowLock: boolean;
    };
    noteVisibility: {
        standard: string[];
        '3Q': string[];
        rating: string[];
        sleep: string[];
    };
    generalPreferences: {
        convertTagEnabled: boolean;
        autoSaveEnabled: boolean;
        showBackgroundImg: boolean;
    };
    depthAndSize: {
        enabled: boolean;
        hSpace: number[];
        vPosition: number[];
        vSize: number[];
    };
    doorway: number;
    fcmToken: string;
    tags: {
        [n: number]: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        };
        length: number;
        toString(): string;
        toLocaleString(): string;
        pop(): {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | undefined;
        push(...items: ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[]): number;
        concat(...items: ConcatArray<{
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }>[]): ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[];
        concat(...items: ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | ConcatArray<{
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }>)[]): ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[];
        join(separator?: string | undefined): string;
        reverse(): ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[];
        shift(): {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | undefined;
        slice(start?: number | undefined, end?: number | undefined): ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[];
        sort(compareFn?: ((a: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, b: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }) => number) | undefined): ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[];
        splice(start: number, deleteCount?: number | undefined): ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[];
        splice(start: number, deleteCount: number, ...items: ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[]): ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[];
        unshift(...items: ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[]): number;
        indexOf(searchElement: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, fromIndex?: number | undefined): number;
        lastIndexOf(searchElement: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, fromIndex?: number | undefined): number;
        every<S extends {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }>(predicate: (value: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, index: number, array: ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[]) => value is S, thisArg?: any): this is S[];
        every(predicate: (value: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, index: number, array: ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[]) => unknown, thisArg?: any): boolean;
        some(predicate: (value: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, index: number, array: ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[]) => unknown, thisArg?: any): boolean;
        forEach(callbackfn: (value: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, index: number, array: ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[]) => void, thisArg?: any): void;
        map<U>(callbackfn: (value: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, index: number, array: ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[]) => U, thisArg?: any): U[];
        filter<S_1 extends {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }>(predicate: (value: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, index: number, array: ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[]) => value is S_1, thisArg?: any): S_1[];
        filter(predicate: (value: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, index: number, array: ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[]) => unknown, thisArg?: any): ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[];
        reduce(callbackfn: (previousValue: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, currentValue: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, currentIndex: number, array: ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[]) => {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }): {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        };
        reduce(callbackfn: (previousValue: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, currentValue: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, currentIndex: number, array: ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[]) => {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, initialValue: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }): {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        };
        reduce<U_1>(callbackfn: (previousValue: U_1, currentValue: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, currentIndex: number, array: ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[]) => U_1, initialValue: U_1): U_1;
        reduceRight(callbackfn: (previousValue: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, currentValue: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, currentIndex: number, array: ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[]) => {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }): {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        };
        reduceRight(callbackfn: (previousValue: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, currentValue: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, currentIndex: number, array: ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[]) => {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, initialValue: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }): {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        };
        reduceRight<U_2>(callbackfn: (previousValue: U_2, currentValue: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, currentIndex: number, array: ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[]) => U_2, initialValue: U_2): U_2;
        find<S_2 extends {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }>(predicate: (this: void, value: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, index: number, obj: ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[]) => value is S_2, thisArg?: any): S_2 | undefined;
        find(predicate: (value: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, index: number, obj: ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[]) => unknown, thisArg?: any): {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | undefined;
        findIndex(predicate: (value: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, index: number, obj: ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[]) => unknown, thisArg?: any): number;
        fill(value: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, start?: number | undefined, end?: number | undefined): ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[];
        copyWithin(target: number, start: number, end?: number | undefined): ({
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        })[];
        [Symbol.iterator](): IterableIterator<{
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }>;
        entries(): IterableIterator<[number, {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }]>;
        keys(): IterableIterator<number>;
        values(): IterableIterator<{
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }>;
        [Symbol.unscopables](): {
            copyWithin: boolean;
            entries: boolean;
            fill: boolean;
            find: boolean;
            findIndex: boolean;
            keys: boolean;
            values: boolean;
        };
        includes(searchElement: {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
            background: number[];
        } | {
            category: string;
            type: string;
            short: string;
            tags: string[];
            positions: {
                min: number;
                max: number;
            }[];
            energy: string[];
            satisfaction: string[];
            required: boolean;
            used: boolean;
            locked: boolean;
            noteLocked: boolean;
            cover: number;
        }, fromIndex?: number | undefined): boolean;
    };
    selectedFont: string;
    user: {
        birthdate: string;
        over13: boolean;
        phone: string;
        verifyMe: boolean;
        verifyTokenSent: boolean;
        validatedPhone: boolean;
        acceptedTermsSMS: boolean;
    };
    profiles: {
        type: {
            mbti: never[];
        }[];
    };
    qtyTotalUniqueDaysAppWasOpened: number;
    appLastNoteSavedDate: null;
    ratings: {
        ios: {
            lastRequestDate: null;
        };
    };
} | undefined, action: any): any;
