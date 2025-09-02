import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import OtpScreen from "../screens/Auth/OtpScreen";
import LoginScreen  from "../screens/Auth/LoginScreen"
// import OnboardingScreen from "../screens/Auth/OnboardingScreen";
import TermOfService from "../screens/Auth/TermOfService";
import PrivacyPolicy from "../screens/Auth/PrivacyPolicy";

const NativeStack = createNativeStackNavigator();

const AuthNavigator=()=>{
    return(
        <NativeStack.Navigator
        screenOptions={{ headerShown: false }}
        initialRouteName={'Login'}
        >
            {/* <NativeStack.Screen name="OnboardingScreen" component={OnboardingScreen} /> */}
            <NativeStack.Screen name="Login" component={LoginScreen} />
            <NativeStack.Screen name="otp" component={OtpScreen} />
            <NativeStack.Screen name="TermOfService" component={TermOfService} />
            <NativeStack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
        </NativeStack.Navigator>
    )
}
export default AuthNavigator;