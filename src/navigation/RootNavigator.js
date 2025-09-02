import { StyleSheet, Text, View } from 'react-native'
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from 'react'
import CheckCredentailsScreen from '../screens/CheckCredentailsScreen';
import AuthNavigator from "./AuthNavigator";
import MainNavigator from "./MainNavigator";
import NotificationScreen from '../screens/Main/Notification/NotificationScreen';
import FriendProfile from '../screens/Main/FriendProfile/FriendProfile';
import ChatWithUser from '../chat/ChatWithUser';
import VideoRecordScreen from '../screens/Main/PostUpload/VideoRecordScreen';
import  {ZegoUIKitPrebuiltCallWaitingScreen, ZegoUIKitPrebuiltCallInCallScreen } from '@zegocloud/zego-uikit-prebuilt-call-rn';


const NativeStack = createNativeStackNavigator();


const RootNavigator = () => {
  return (
    <NativeStack.Navigator 
        screenOptions={{
            headerShown:false
        }}
        >
       <NativeStack.Screen name="CheckCredentials" component={CheckCredentailsScreen} />           
       <NativeStack.Screen name="Auth" component={AuthNavigator} />
       <NativeStack.Screen name="Main" component={MainNavigator} /> 
       <NativeStack.Screen name="NotificationScreen" component={NotificationScreen} />          
       <NativeStack.Screen name="FriendProfile" component={FriendProfile} />          
       <NativeStack.Screen name="ChatWithUser" component={ChatWithUser} /> 
       <NativeStack.Screen name="VideoRecordScreen" component={VideoRecordScreen} />          
       <NativeStack.Screen
        options={{ headerShown: false }}
        // DO NOT change the name 
        name="ZegoUIKitPrebuiltCallWaitingScreen"
        component={ZegoUIKitPrebuiltCallWaitingScreen}
        />
        <NativeStack.Screen
            options={{ headerShown: false }}
            // DO NOT change the name
            name="ZegoUIKitPrebuiltCallInCallScreen"
            component={ZegoUIKitPrebuiltCallInCallScreen}
        />
    </NativeStack.Navigator>        
  )
}

export default RootNavigator

const styles = StyleSheet.create({})