export namespace ProfileSelectors {
    const type: {
        mbti: {
            source: {
                name: string;
                url: string;
                profileTypesLabel: string;
                categories: {
                    name: string;
                    displayName: string;
                    profileTypes: {
                        mainTypeShortName: string;
                        mainTypeLabel: string;
                        mainTypeImage: any;
                        typeUrl: string;
                        requireSubType: boolean;
                        subTypes: {
                            subTypeShortName: string;
                            subTypeLabel: string;
                        }[];
                    }[];
                }[];
            }[];
        };
    }[];
}
