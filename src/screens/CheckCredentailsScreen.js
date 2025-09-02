import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { globalStyles } from '../theme/globalStyles'
import {Colors} from '../theme/Colors'
import useAuth from '../store/useAuth'
import AsyncStorage from '@react-native-async-storage/async-storage'
const CheckCredentailsScreen = ({navigation}) => {

 const setUser = useAuth(state => state.setUser);

  useEffect(()=>{
    (async()=>{
       const userString = await AsyncStorage.getItem('user');
       if(userString){
         setUser(JSON.parse(userString));
         navigation.reset({
           index:0,
           routes:[{name:'Main'}],
         });
       }else{
         navigation.reset({
           index:0,
           routes:[{name:'Auth'}],
         });
       }
    })();
  },[]);

  return (
    <View style={globalStyles.container}>
     <ActivityIndicator size={"large"} color={Colors.primary} />
    </View>
  )
}

export default CheckCredentailsScreen

const styles = StyleSheet.create({})