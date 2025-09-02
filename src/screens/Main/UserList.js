import { View, Text, FlatList, StyleSheet, Dimensions, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import firestore from "@react-native-firebase/firestore";
import useAuth from '../../store/useAuth';
import { globalStyles } from '../../theme/globalStyles';
import { Colors } from '../../theme/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';

const UserList = ({navigation}) => {
  const user = useAuth((state)=>state.user);
  const setUser = useAuth(state=>state.setUser);
  console.log(user);
  const [contacts, setContacts]=useState([]);
  useEffect(()=>{
    getUsers();
  },[user]);

  const getUsers = async()=>{
     const userDocs = await firestore()
     .collection('users')
     .get();
     const users=[];
     userDocs.forEach(doc=>{
      users.push({
        id:doc.id,
        ...doc.data(),
      });
     })
     setContacts(users);
  }
   async function logout(){
     //ZIM.logout();
     //ZPNs.logout();
     setUser(null);
     await AsyncStorage.removeItem("user");
     navigation.reset({
      index:0,
      routes:[{name:'Auth'}],
     })
   }
   console.log(contacts);
  return (
    <View style={globalStyles.container}>
      <FlatList data={contacts} 
        renderItem={({item})=>(
          <View style={styles.contact}>
           {/* <Text style={styles.username}>{item.username}</Text> */}
           <Text style={styles.username}>{item.id}{item.mobileNo}</Text>
           <View style={styles.actionBtns}>
           
            
           </View>
          </View>
        )} 
        keyExtractor={item=>item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.flatlistContainer}
        />
        <TouchableOpacity onPress={logout}>
           <Text style={{color:Colors.black}}>Logout</Text>
        </TouchableOpacity>
    </View>
  )
}

export default UserList

const {width} =Dimensions.get("screen");

const styles = StyleSheet.create({
  actionBtns:{
    flexDirection:'row',
    alignItems:'center'
  },
  contact:{
    width:'100%',
    padding:10,
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between'
  },
  flatlistContainer:{
    width:width,
  },
  username:{
    fontSize:"bold",
    fontSize:20,
    color:Colors.black
  }
})