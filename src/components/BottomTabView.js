import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Ionic from 'react-native-vector-icons/Ionicons';
import { responsiveHeight } from 'react-native-responsive-dimensions';
import config from '../config';
import VideoPost from '../screens/Main/Profile/VideoPost';
import ImagePost from '../screens/Main/Profile/ImagePost';

const BottomTabView = () => {

  const Tab = createMaterialTopTabNavigator();


  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarStyle: { backgroundColor: config.backgroundColor },
        tabBarShowLabel: false,
        tabBarIndicatorStyle: {
          backgroundColor: config.defaultFontColor,
          height: responsiveHeight(0.6),
        },
        tabBarIcon: ({ focused, colour }) => {
          let iconName;

          if (route.name === 'ImagePost') {
            iconName = focused ? 'images' : 'images';
            colour = focused ? '#4f555f' : config.defaultFontColor;
          }
          else if (route.name === 'VideoPost') {
            iconName = focused ? 'play-circle' : 'play-circle-outline';
            colour = focused ? '#4f555f' : config.defaultFontColor;
          }

          return <Ionic name={iconName} color={colour} size={22} />;
        },
      })}>

      <Tab.Screen name="ImagePost" component={ImagePost} />
      <Tab.Screen name="VideoPost" component={VideoPost} />

    </Tab.Navigator>
  );
};

export default BottomTabView;