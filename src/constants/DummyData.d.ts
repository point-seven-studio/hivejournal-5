export namespace threeThings {
    namespace jimmy {
        const questions: string[][];
        const introTexts: string[][];
        const congratsText: string;
    }
    namespace q {
        const questions_1: string[][];
        export { questions_1 as questions };
        const introTexts_1: string[][];
        export { introTexts_1 as introTexts };
        const congratsText_1: string;
        export { congratsText_1 as congratsText };
    }
    const continueBtnTexts: string[];
    const snoozeBtnTexts: string[];
}
export namespace restUp {
    export namespace jimmy_1 {
        const introTexts_2: string[];
        export { introTexts_2 as introTexts };
    }
    export { jimmy_1 as jimmy };
    export namespace q_1 {
        const introTexts_3: string[];
        export { introTexts_3 as introTexts };
    }
    export { q_1 as q };
}
export const adminUsers: string[];
export const bots: {
    'hive-bot1@gmx.com': {
        standard: string[];
        '3Q': string[];
        rating: string[];
        sleep: string[];
    };
    'iloveaustralia@gmx.com': {
        standard: string[];
        '3Q': string[];
        rating: string[];
        sleep: string[];
    };
};
