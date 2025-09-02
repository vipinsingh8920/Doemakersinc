import { StyleSheet} from 'react-native'
import React from 'react'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import HomeScreen from '../screens/Main/HomeScreen'
import Reels from '../screens/Main/Reels'
import Ionic from 'react-native-vector-icons/Ionicons';
import NotificationScreen from '../screens/Main/Notification/NotificationScreen'
import ProfileScreen from '../screens/Main/Profile/ProfileScreen'
import EditProfile from '../screens/Main/EditProfile'
import Search from '../screens/Main/Search'
import config from '../config'

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function SearchStack() {
  return (
      <Stack.Navigator
        initialRouteName="Searchdata"
        screenOptions={{headerShown: false}}
        >
        <Stack.Screen
          name="Searchdata"
          component={Search} />
        <Stack.Screen
          name="searchscreen"
          component={Search} />  
      </Stack.Navigator>
  );
}
   
function AccountStack() {
  return (
      <Stack.Navigator
        initialRouteName="ProfileScreen"
        screenOptions={{headerShown: false}}
        >
        <Stack.Screen
          name="ProfileScreen"
          component={ProfileScreen} />
        <Stack.Screen
          name="EditProfile"
          component={EditProfile} />  
      </Stack.Navigator>
  );
}

const BottomTabScreen = () => {


 

  return (
    <Tab.Navigator
    screenOptions={({route}) => ({
      tabBarHideOnKeyboard: true,
      tabBarShowLabel: false,
      headerShown: false,
      tabBarStyle: {
        backgroundColor:config.backgroundColor
      },
      tabBarIcon: ({focused, size}) => {
        let iconName;
        if (route.name === 'Home') {
          iconName = focused ? 'home-sharp' : 'home-outline';
          size = focused ? size + 5 : size + 1;
        } else if (route.name === 'Search') {
          iconName = focused ? 'search' : 'search-outline';
        } else if (route.name === 'Reels') {
          iconName = focused
            ? 'caret-forward-circle'
            : 'caret-forward-circle-outline';
        } else if (route.name === 'NotificationScreen') {
          iconName = focused ? 'heart' : 'heart-outline';
        } else if (route.name === 'Profile') {
          iconName = focused ? 'person-circle' : 'person-outline';
        }

        return <Ionic name={iconName} size={size} color={config.defaultFontColor} />;
      },
    })}>
    <Tab.Screen name="Home" component={HomeScreen} />
    <Tab.Screen name="Search" component={SearchStack} />
    <Tab.Screen name="Reels" component={Reels} />
    <Tab.Screen name="NotificationScreen" component={NotificationScreen} />
    <Tab.Screen name="Profile" component={AccountStack} />
  </Tab.Navigator>
  )
}

export default BottomTabScreen

const styles = StyleSheet.create({})