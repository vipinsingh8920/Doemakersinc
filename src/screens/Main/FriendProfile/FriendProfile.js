import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity,  SafeAreaView} from 'react-native';
import Ionic from 'react-native-vector-icons/Ionicons';
import {ProfileBody, ProfileButtons} from './ProfileBody';
import config from '../../../config';
import useAuth from '../../../store/useAuth';
import Loader from '../../../components/Loader';
import FriendBottomTabView from './FriendBottomTabView';
import friendId from '../../../store/friendId';
const FriendProfile = ({route, navigation}) => {
  const setFriendId = friendId(state => state.setFriendId);
  const {id,name,photo,mobile} = route.params;
  const userData = useAuth((state)=>state.user);
  const [isloading, setIsLoading] = useState(false);
useEffect(()=>{
  setFriendId(id)
},[])
  return (
    <SafeAreaView
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: 'white',
        padding: 10,
        backgroundColor:config.backgroundColor
      }}>
      <View style={{flexDirection: 'row',marginHorizontal:10,alignItems: 'center'}}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionic name="arrow-back" style={{fontSize: 20, color:config.defaultFontColor, }} />
        </TouchableOpacity>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '92%',
          }}>
          <Text style={{fontSize: 15,color:config.defaultFontColor, marginLeft: 10, fontWeight: 'bold'}}>
            {name}
          </Text>
        </View>
      </View>
      <ProfileBody
        name={name}
        profileImage={photo}
        user_id={id}
        setIsLoading={setIsLoading}
        userData={userData}
      />
      <ProfileButtons 
      id={id} 
      mobile={mobile}
      my_id={userData.id}
      setIsLoading={setIsLoading}
      userData={userData}
       />
      <Text
        style={{
          paddingVertical: 10,
          fontSize: 15,
          marginHorizontal:10,
          color:config.defaultFontColor, 
          fontWeight: 'bold',
        }}>
       
      </Text>
       <FriendBottomTabView/>
      <Loader visible={isloading} />
    </SafeAreaView>
  );
};

export default FriendProfile;