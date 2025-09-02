import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';
import COLORS from './Color';
import config from '../config';
import { Header, Left, IconBtn, HeaderTitle, Right } from './utils';
import useAuth from '../store/useAuth';
import firestore from '@react-native-firebase/firestore'
import Loader from './Loader';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
export const ProfileBody = ({
  name,
  accountName,
  profileImage,
  post,
  followers,
  following,
  uid,
}) => {
  const navigation = useNavigation();
  return (
    <>
      <Header>
        <Left>
          <IconBtn icon={'arrowleft'} size={responsiveFontSize(3.5)}
            onPress={() => navigation.goBack()}
          />
          <HeaderTitle>{accountName}</HeaderTitle>
        </Left>

      </Header>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-around',
          paddingVertical: 20,
        }}>
        <View
          style={{
            alignItems: 'center',
          }}>
          <Image
            source={profileImage}
            style={{
              resizeMode: 'cover',
              width: 80,
              height: 80,
              borderRadius: 100,
            }}
          />
          <Text
            style={{
              textTransform: 'capitalize',
              color: config.defaultFontColor,
              paddingVertical: 5,
              fontWeight: 'bold',
            }}>
            {name}
          </Text>
        </View>
        <View style={{ alignItems: 'center' }}>
          <Text style={{ fontWeight: 'bold', color: config.defaultFontColor, fontSize: 18 }}>{post}</Text>
          <Text style={{ color: config.defaultFontColor }}>Posts</Text>
        </View>
        <View style={{ alignItems: 'center' }}>
          <Text style={{ fontWeight: 'bold', color: config.defaultFontColor, fontSize: 18 }}>{followers}</Text>
          <Text style={{ color: config.defaultFontColor }}>Followers</Text>
        </View>
        <View style={{ alignItems: 'center' }}>
          <Text style={{ fontWeight: 'bold', color: config.defaultFontColor, fontSize: 18 }}>{following}</Text>
          <Text style={{ color: config.defaultFontColor }}>Following</Text>
        </View>
      </View>
    </>
  );
};

export const ProfileButtons = ({item, name, accountName, profileImage,uid,followUser,setFollow}) => {
  const user = useAuth((state) => state.user);
  const [follow, setFollowB] = useState(false);
  const [isloading, setIsLoading] = useState(false);
  console.log(item);

  async function getAllUSer() {
    setIsLoading(true)
    const userDocs = await firestore()
      .collection('userChats').doc(user.uid)
      .get();
    if(userDocs.data()!==undefined){
    Object.entries(userDocs.data())?.sort((a,b)=>b[1].date - a[1].date).map((product, index) => (
      (product[1].userInfo.uid==uid&&`${product[1].request}`=="yes")&&setFollowB(true)
    ))
    }
    setIsLoading(false)
  }

  useEffect(() => {
    getAllUSer()
  }, [user.mobileNo]);



  const FollowThis = async () => {
    //setIsLoading(true)
    let loginUserId = `${user.id}`;
    let searchUserID = `${item.id}`;
    console.log(loginUserId,searchUserID)
    const combinedId =
    loginUserId > searchUserID
        ? loginUserId + '-' + searchUserID
        : searchUserID + '-' + loginUserId;

      let notification = {
        toId:searchUserID,
        user_id: loginUserId,
        user_name: user.fullname,
        user_profile: user.profileImg,
        notificationType: 'follow_request',
        notification:`${user.fullname} sent you a follow request.`,
        created_at:new Date(),
      }

      try{ await firestore()
        .collection(`notifications`).add(notification)} 
        catch(error){
          console.log(error.message);
         }
            
    //loginUserId
    const loginUser=firestore().collection(`users/${loginUserId}/friend`).doc(`${combinedId}`)   
    const loginUserdoc = await loginUser.get();
    if (!loginUserdoc.exists) {
     await firestore()
        .collection(`users/${loginUserId}/friend`)
        .doc(`${combinedId}`)
        .set({uid: searchUserID,
          mobileNo: item.mobileNo,
          displayName: item.fullname,
          photoURL: item.profileImg,
          followDate:new Date(),
          followType:`following`
        })
        
    } else {
     await firestore().collection(`users/${loginUserId}/friend`).doc(combinedId).update({
      uid: searchUserID,
      mobileNo: item.mobileNo,
      displayName: item.fullname,
      photoURL: item.profileImg,
      });
    }

    //searchUserID
    const searchUser=firestore().collection(`users/${searchUserID}/friend`).doc(`${combinedId}`)   
    const searchUserdoc = await searchUser.get();
    
    if (!searchUserdoc.exists) {
     await firestore()
        .collection(`users/${searchUserID}/friend`)
        .doc(`${combinedId}`)
        .set({uid: user.id,
          mobileNo: user.mobileNo,
          displayName: user.fullname,
          photoURL: user.profileImg,
          followDate:new Date(),followType:`follower`})
          
    } else {
      firestore().collection(`users/${searchUserID}/friend`).doc(`${combinedId}`).update({
        uid: user.id,
        mobileNo: user.mobileNo,
        displayName: user.fullname,
        photoURL: user.profileImg,
      });
    }
    setFollowB(true);
    setIsLoading(false)
  }

  async function unFollow() {
    followUser>0?setFollow(followUser-1):setFollow(0)
    setIsLoading(true)
    let clubid = `${item.uid}`;
    const combinedId =
      user.uid > clubid
        ? user.uid + '-' + clubid
        : clubid + '-' + user.uid;
    
   await firestore().collection('userChats').doc(user.uid).update({
      [combinedId + ".request"]: "no",   
      [combinedId + ".date"]: new Date(),
    });   
   await firestore().collection('userChats').doc(clubid).update({
      [combinedId + ".request"]: "no",    
      [combinedId + ".date"]: new Date(),
    });
    setFollowB(false);
    setIsLoading(false)
  }

  return (
    <>
      <View
        style={{
          width: '100%',
          flexDirection: 'row',
          justifyContent: 'space-evenly',
          alignItems: 'center',
        }}>
        {!follow ?
          <TouchableOpacity
            onPress={() => FollowThis()}
            style={{ width: '42%' }}>
            <View
              style={{
                width: '100%',
                height: 35,
                borderRadius: 5,
                backgroundColor: follow ? COLORS.appLogoGreen : '#3493D9',
                borderWidth: follow ? 1 : 0,
                borderColor: follow ? COLORS.appLogoGreen : '#3493D9',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Text style={{ color: follow ? 'black' : 'white' }}>
                {follow ? 'Following' : 'Follow'}
              </Text>
            </View>
          </TouchableOpacity>
          : <TouchableOpacity
            onPress={() => unFollow()}
            style={{ width: '42%' }}>
            <View
              style={{
                width: '100%',
                height: 35,
                borderRadius: 5,
                backgroundColor: follow ? COLORS.appLogoGreen : '#3493D9',
                borderWidth: follow ? 1 : 0,
                borderColor: follow ? COLORS.appLogoGreen : '#3493D9',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Text style={{ color: follow ? 'black' : 'white' }}>
                {follow ? 'Following' : 'Follow'}
              </Text>
            </View>
          </TouchableOpacity>}
        <View
          style={{
            width: '42%',
            height: 35,
            borderWidth: 1,
            borderColor: '#DEDEDE',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 5,
          }}>
          <Text style={{ color: config.defaultFontColor }}>Message</Text>
        </View>
        <View
          style={{
            width: '10%',
            height: 35,
            borderWidth: 1,
            borderColor: '#DEDEDE',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 5,
          }}>
          <Feather
            name="chevron-down"
            style={{ fontSize: 20, color: config.defaultFontColor }}
          />
        </View>
      </View>
      <Loader visible={isloading} />
    </>
  );
};