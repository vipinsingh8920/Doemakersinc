import React,{useEffect,useState} from 'react';
import {View, Text, ScrollView} from 'react-native';
import {ProfileBody, ProfileButtons} from '../../components/ProfileBody';
import Entypo from 'react-native-vector-icons/Entypo';
import BottomTabView from '../../components/BottomTabView';
import { Wrapper } from '../../components/utils';
import config from '../../config';
import firestore from '@react-native-firebase/firestore'
import useAuth from '../../store/useAuth';

const Profile = (props) => {
  const {route} = props;
  const userData = useAuth((state)=>state.user);
const [follow,setFollow] = useState(0);
const [follower,setFollower] = useState(0);
const [post,setPost] = useState(0);
const [isloading,setIsLoading] = useState(false);

  let circuls = [];
  let numberofcircels = 10;

  

  useEffect(() => {
  const subscriber = firestore()
    .collection('userChats')
    .doc(route.params.item.id)
    .onSnapshot(userDocs => {
      if(userDocs.data()!==undefined){
        Object.entries(userDocs.data())?.sort((a,b)=>b[1].date - a[1].date).map((product, index) => (
          (product[1].request.toString()=="confirm" &&  product[1].userInfo.type.toString()=="follow") && 
         // console.log('hi',product[1].request.toString())
          setFollow(follow+1)
          )) 
        setFollower(0)
        Object.entries(userDocs.data())?.sort((a,b)=>b[1].date - a[1].date).map((product, index) => (
          (product[1].request.toString()=="confirm" &&  product[1].userInfo.type.toString()=="follower") && 
        //  console.log('hi',product[1].request.toString())
          setFollower(follower+1)
        ))
        }
    });
  return () => subscriber();
}, [userData.id]);

  for (let index = 0; index < numberofcircels; index++) {
    circuls.push(
      <View key={index}>
        {index === 0 ? (
          <View
            style={{
              width: 60,
              height: 60,
              borderRadius: 100,
              borderWidth: 1,
              opacity: 0.7,
              marginHorizontal: 5,
              justifyContent: 'center',
              alignItems: 'center',
              borderColor:config.defaultFontColor
            }}>
            <Entypo name="plus" style={{fontSize: 40, color: config.defaultFontColor}} />
          </View>
        ) : (
          <View
            style={{
              width: 60,
              height: 60,
              borderRadius: 100,
              backgroundColor: config.defaultFontColor,
              opacity: 0.1,
              marginHorizontal: 5,
              borderColor:config.defaultFontColor
            }}></View>
        )}
      </View>,
    );
  }

  return (
    <Wrapper>
      <View style={{width: '100%', padding: 10}}>
        <ProfileBody
          name={route.params.item.fullname}
          accountName={route.params.item.fullname}
          profileImage={{uri:route.params.item.profileImg}}
          followers={follower}
          following={follow}
          post={post}
          uid={route.params.item.id}
        />
        <ProfileButtons
          item={route.params.item}
          name="Mr Peobody"
          accountName="mr_peobody"
          profileImage={require('../../storage/images/userProfile.png')}
          uid={route.params.item.id}
          followUser={follow}
          setFollow={setFollow}
        />
      </View>
      <View>
        <Text
          style={{
            padding: 10,
            letterSpacing: 1,
            fontSize: 14,
          }}>
          Story Highlights
        </Text>
        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          style={{
            paddingVertical: 5,
            paddingHorizontal: 10,
          }}>
          {circuls}
        </ScrollView>
      </View>
      <BottomTabView />
    </Wrapper>
  );
};

export default Profile;