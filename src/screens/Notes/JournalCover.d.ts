import React from 'react';
import { Animated } from 'react-native';
export default class JournalCover extends React.Component {
    journalCovers: any[];
    animatedRightMargin: Animated.Value;
    constructor(props: any);
    onIndexChanged: (index: any) => void;
    hideJournalSelector: () => void;
    showJournalSelector: () => void;
    toggleJournalSelector: () => void;
    onAddJournal: () => void;
    onEditJournal: (index: any) => void;
    onCloseModal: () => void;
    render(): JSX.Element;
}
