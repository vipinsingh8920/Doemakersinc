import React, { useState, useEffect } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
} from 'react-native';

import { usePrevious } from './helpers/StateHelpers';
import { IUserStory, StoryCircleListItemProps } from './interfaces';
import Avatar from '../../../components/Avatar';
import DEFAULT_AVATAR from './assets/images/no_avatar.png';

import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import config from '../../../config';
import COLORS from '../../../components/Color';

const StoryCircleListItem = ({
  item,
  unPressedBorderColor,
  pressedBorderColor,
  unPressedAvatarTextColor,
  pressedAvatarTextColor,
  avatarSize = 60,
  showText,
  avatarTextStyle,
  handleStoryItemPress,
  avatarImageStyle,
  avatarWrapperStyle,
}: StoryCircleListItemProps) => {
  const [isPressed, setIsPressed] = useState(item?.seen);

  const prevSeen = usePrevious(item?.seen);

  useEffect(() => {
    if (prevSeen != item?.seen) {
      setIsPressed(item?.seen);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item?.seen]);

  const _handleItemPress = (item: IUserStory) => {
    if (handleStoryItemPress) handleStoryItemPress(item);

    setIsPressed(true);
  };

  const avatarWrapperSize = avatarSize + 4;




return (
  <View style={styles.container}>
    <TouchableOpacity
      onPress={() => _handleItemPress(item)}
      style={[
        styles.avatarWrapper,
        {
          height: avatarWrapperSize,
          width: avatarWrapperSize,
        },
        avatarWrapperStyle,
        !isPressed
          ? {
              borderColor: unPressedBorderColor ?? 'red',
            }
          : {
              borderColor: pressedBorderColor ?? 'grey',
            },
      ]}
    >
      <Image
        style={[
          {
            height: avatarSize,
            width: avatarSize,
            borderRadius: 100,
          },
          avatarImageStyle,
        ]}
        source={{ uri: item.user_image }}
        defaultSource={Platform.OS === 'ios' ? DEFAULT_AVATAR : null}
      />
    </TouchableOpacity>
    {showText && (
      <Text
        numberOfLines={1}
        ellipsizeMode="tail"
        style={[
          {
            width: avatarWrapperSize,
            ...styles.text,
            ...avatarTextStyle,
          }
        ]}
      >
        {item.user_name}
      </Text>
    )}
  </View>
);
};

export default StoryCircleListItem;

const styles = StyleSheet.create({
  container: {
    marginVertical: 5,
    marginRight: 10,
  },
  avatarWrapper: {
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderColor: 'red',
    borderRadius: 100,
    height: 64,
    width: 64,
  },
  card:{
    width: responsiveWidth(28),
    height: responsiveHeight(20),
    marginRight: responsiveWidth(2.7),
    borderColor:config.defaultFontColor,
    borderWidth:responsiveFontSize(0.1),
    borderRadius: responsiveFontSize(1),
    },
    image:{
      width: '100%',
      height: responsiveHeight(20),
      borderRadius: responsiveFontSize(1),
    },
    cardUser:{
      position:'absolute',
      top: responsiveWidth(1.5),
      left: responsiveWidth(1.5),
      borderColor:config.defaultFontColor,
      borderRadius: responsiveWidth(5),
      width: responsiveWidth(10),
      height: responsiveWidth(10),
      alignItems: 'center',
      justifyContent: 'center'
    },
    cardFooter:{
      width: '100%',
      position: 'absolute',
      bottom: responsiveHeight(1.4),
      alignItems: 'center',
    },
	text:{
		fontSize: 13,
		fontWeight: 'bold',
		color: config.defaultFontColor,
	}
});
