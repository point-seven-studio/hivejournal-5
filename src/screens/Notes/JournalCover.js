'use strict';
/* eslint-disable react-native/no-inline-styles */
/* jshint esversion: 8 */
Object.defineProperty(exports, '__esModule', {value: true});
const react_1 = require('react');
const react_native_1 = require('react-native');
const react_native_swiper_1 = require('react-native-swiper');
const react_native_video_1 = require('react-native-video');
const react_native_modal_wrapper_1 = require('react-native-modal-wrapper');
const JournalSelector_1 = require('./JournalSelector');
const Colors_1 = require('../../constants/Colors');
const LoadingOverlay_1 = require('../../widgets/LoadingOverlay');
const _styles_1 = require('./_styles');
const utils_1 = require('../../utils');
const EditTagType_1 = require('../Settings/Tags/EditTagType');
const ImageConstants_1 = require('../../constants/ImageConstants');
const coverVideos = [
  require('../../../assets/videos/clean/video.mov'),
  require('../../../assets/videos/running/video.mov'),
];
const closeIcon = require('../../../assets/icons/glyph_close_32x32.png');
const WIDTH = react_native_1.Dimensions.get('window').width;
class JournalCover extends react_1.default.Component {
  constructor(props) {
    super(props);
    this.onIndexChanged = (index) => {
      this.props.onChange(this.props.tags[index].type, index);
    };
    this.hideJournalSelector = () => {
      const {isOpenedSelector} = this.state;
      if (isOpenedSelector) {
        this.toggleJournalSelector();
      }
    };
    this.showJournalSelector = () => {
      const {isOpenedSelector} = this.state;
      if (isOpenedSelector) {
        return;
      }
      this.toggleJournalSelector();
    };
    this.toggleJournalSelector = () => {
      const {isOpenedSelector} = this.state;
      react_native_1.Animated.timing(this.animatedRightMargin, {
        toValue: isOpenedSelector ? 0 : (-1 * WIDTH) / 2,
        duration: 300,
        useNativeDriver: true,
      }).start();
      console.log(global.eventEmitter);
      this.setState(
        {
          isOpenedSelector: !isOpenedSelector,
        },
        () => {
          global.eventEmitter.emit('TOGGLE_JOURNAL_SELECTOR', {
            opened: !isOpenedSelector,
          });
        },
      );
    };
    this.onAddJournal = () => {
      this.setState({
        selectedJournal: -1,
        isJournalAddModal: true,
      });
    };
    this.onEditJournal = (index) => {
      this.setState({
        selectedJournal: index,
        isJournalAddModal: true,
      });
    };
    this.onCloseModal = () => {
      this.setState({
        isJournalAddModal: false,
      });
    };
    this.journalCovers = ImageConstants_1.default.journalCovers;
    this.animatedRightMargin = new react_native_1.Animated.Value(0);
    this.state = {
      isOpenedSelector: false,
      loading: false,
      selectedJournal: -1,
      isJournalAddModal: false,
    };
  }
  render() {
    const {width, height} = react_native_1.Dimensions.get('window');
    const {
      isFirstVisit,
      index,
      tags,
      from,
      onPress,
      onSelectJournal,
    } = this.props;
    const {
      isOpenedSelector,
      loading,
      isJournalAddModal,
      selectedJournal,
    } = this.state;
    const vWidth = width / 2;
    const vHeight = (vWidth * 480) / 854;
    const items = [];
    if (from !== 'todo') {
      tags.forEach((item, _index) => {
        const option =
          typeof item.option === 'undefined' || item.option === null
            ? -1
            : item.option;
        items.push(
          react_1.default.createElement(
            react_native_1.TouchableWithoutFeedback,
            {
              onPress: () => onPress(_index),
              style: {flex: 1, borderWidth: 10, borderColor: 'blue'},
              key: `journal-cover-${_index}`,
            },
            react_1.default.createElement(
              react_native_1.View,
              {style: {flex: 1}},
              option >= 0 &&
                react_1.default.createElement(react_native_video_1.default, {
                  source: coverVideos[option],
                  style: {
                    width: vWidth,
                    height: vHeight,
                    position: 'absolute',
                    marginTop: 100,
                    left: vWidth * 0.4,
                  },
                  muted: true,
                  repeat: true,
                  resizeMode: 'cover',
                  rate: 1.0,
                  ignoreSilentSwitch: 'obey',
                }),
              react_1.default.createElement(react_native_1.Image, {
                source: this.journalCovers[
                  typeof item.cover === 'undefined' ? 0 : item.cover
                ],
                style: {
                  width: width,
                  height: height,
                  position: 'absolute',
                  top: 0,
                  left: 0,
                },
              }),
            ),
          ),
        );
      });
    }
    const editModal = react_1.default.createElement(
      react_native_modal_wrapper_1.default,
      {
        containerStyle: [
          _styles_1.default.modalContainer,
          {
            marginHorizontal: 0,
            marginTop: utils_1.default.getInsetTop(),
          },
        ],
        style: _styles_1.default.modal,
        onRequestClose: this.onCloseModal,
        shouldAnimateOnRequestClose: true,
        shouldCloseOnOverlayPress: true,
        visible: isJournalAddModal,
        position: 'right',
      },
      react_1.default.createElement(
        react_native_1.View,
        {
          style: [
            _styles_1.default.modalInner,
            {
              height: utils_1.default.getClientHeight(),
              backgroundColor: 'white',
              borderWidth: 1,
              borderColor: 'white',
            },
          ],
        },
        react_1.default.createElement(EditTagType_1.default, {
          tags: tags,
          selected: selectedJournal,
          onClose: this.onCloseModal,
          setSettings: this.props.setSettings,
        }),
      ),
      react_1.default.createElement(
        react_native_1.TouchableOpacity,
        {
          style: {position: 'absolute', top: 10, right: 10},
          onPress: this.onCloseModal,
        },
        react_1.default.createElement(react_native_1.Image, {
          source: closeIcon,
          style: {tintColor: '#333'},
        }),
      ),
    );
    if (!isFirstVisit) {
      return react_1.default.createElement(
        react_native_1.Animated.View,
        {
          style: [
            {
              position: 'absolute',
              left: WIDTH,
              width: '50%',
              height: '100%',
              backgroundColor: 'rgba(0, 0, 0, .8)',
              transform: [
                {
                  translateX: this.animatedRightMargin,
                },
              ],
              zIndex: 9997,
              marginTop: 20,
              paddingBottom: 40,
            },
            this.props.selectorStyle,
          ],
        },
        react_1.default.createElement(JournalSelector_1.default, {
          allTags: tags,
          onSelect: onSelectJournal,
          onAdd: this.onAddJournal,
          onEdit: this.onEditJournal,
          selected: index,
          isOpened: isOpenedSelector,
          from: from,
        }),
        editModal,
      );
    }
    return react_1.default.createElement(
      react_native_1.View,
      {
        style: [
          {
            flex: 1,
            position: from === 'notes' ? 'relative' : 'absolute',
            right: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, .8)',
            zIndex: 9997,
          },
          this.props.style,
        ],
      },
      react_1.default.createElement(LoadingOverlay_1.default, {
        loading: loading,
      }),
      from !== 'todo' &&
        react_1.default.createElement(
          react_native_swiper_1.default,
          {
            containerStyle: {flex: 1},
            index: index < 0 ? 0 : index,
            loop: false,
            activeDotColor: Colors_1.default.scheme.blue,
            showsPagination: true,
            onIndexChanged: this.onIndexChanged,
          },
          items,
        ),
      react_1.default.createElement(
        react_native_1.Animated.View,
        {
          style: {
            position: 'absolute',
            left: WIDTH,
            width: '50%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, .8)',
            transform: [
              {
                translateX: this.animatedRightMargin,
              },
            ],
          },
        },
        react_1.default.createElement(JournalSelector_1.default, {
          allTags: tags,
          onSelect: onSelectJournal,
          onAdd: this.onAddJournal,
          onEdit: this.onEditJournal,
          selected: index,
          isOpened: isOpenedSelector,
          from: from,
        }),
      ),
      editModal,
    );
  }
}
exports.default = JournalCover;
//# sourceMappingURL=JournalCover.js.map
