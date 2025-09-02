import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BottomTabScreen from "./BottomTabScreen";
import Comment from "../screens/Main/Comment/Comment";
import UserRequest from "../screens/Main/UserRequest";
import HomeScreen from "../screens/Main/HomeScreen";
const NativeStack = createNativeStackNavigator();

const AuthNavigator=()=>{
    return(
    <NativeStack.Navigator
        screenOptions={{ headerShown: false }}
        initialRouteName={'BottomTabScreen'}
        >
      <NativeStack.Screen name="BottomTabScreen" component={BottomTabScreen} />
      <NativeStack.Screen name="Comment" component={Comment} />
      <NativeStack.Screen name="UserList" component={UserRequest} />
      <NativeStack.Screen name="HomeScreen" component={HomeScreen} />
     </NativeStack.Navigator>
    )
}
export default AuthNavigator;