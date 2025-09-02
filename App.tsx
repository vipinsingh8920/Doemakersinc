
import React, { useEffect } from 'react'
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/navigation/RootNavigator';
import SplashScreen from 'react-native-splash-screen'
import { AllowPermission } from './src/utils/PermissionAllow';
import FlashMessage from "react-native-flash-message";
import {ZegoCallInvitationDialog} from "@zegocloud/zego-uikit-prebuilt-call-rn"


function App() {
  useEffect(()=>{AllowPermission()},[])
  useEffect(()=>{
    SplashScreen.hide();
  },[])
  return (
    <NavigationContainer>
      <ZegoCallInvitationDialog />
      <RootNavigator/>
      <FlashMessage
        position="top"
        duration={4000}
      />
    </NavigationContainer>
  );
}

export default App;
