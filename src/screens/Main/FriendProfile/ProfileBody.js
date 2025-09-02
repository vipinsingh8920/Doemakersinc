import React, {useState,useEffect} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import COLORS from '../../../components/Color';
import config from '../../../config';
import firestore from '@react-native-firebase/firestore';
import { getData, postData } from '../../../helpers/axios';
import { FollowThis } from '../../../utils/FirestoreFunction';
import { useNavigation } from '@react-navigation/native';
export const ProfileBody = ({
  name,
  profileImage,
  user_id,
  setIsLoading,
  userData
}) => {
    const [follow,setFollow] = useState(0);
    const [follower,setFollower] = useState(0);
    const [post,setPost] = useState(0);
    
    const countData = postFollowFollowing=async()=>{
         setIsLoading(true)
         const data_result = await getData(`post-follow-following-count?id=${user_id}`)
         setPost(data_result.data.all_post_count)
         setFollow(data_result.data.following)
         setFollower(data_result.data.follower)
         setIsLoading(false)
    }
    useEffect(()=>{
      countData();
    },[])

  return (
    <View>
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
            source={{uri:profileImage}}
            style={{
              resizeMode: 'cover',
              width: 80,
              height: 80,
              borderRadius: 100,
            }}
          />
          <Text
            style={{
              paddingVertical: 5,
              fontWeight: 'bold',
              color:config.defaultFontColor, 
            }}>
            {name}
          </Text>
        </View>
        <View style={{alignItems: 'center'}}>
          <Text style={{fontWeight: 'bold',color:config.defaultFontColor,  fontSize: 18}}>{post}</Text>
          <Text style={{color:config.defaultFontColor}}>Posts</Text>
        </View>
        <View style={{alignItems: 'center'}}>
          <Text style={{fontWeight: 'bold',color:config.defaultFontColor,  fontSize: 18}}>{follower}</Text>
          <Text style={{color:config.defaultFontColor}}>Followers</Text>
        </View>
        <View style={{alignItems: 'center'}}>
          <Text style={{fontWeight: 'bold',color:config.defaultFontColor,  fontSize: 18}}>{follow}</Text>
          <Text style={{color:config.defaultFontColor}}>Following</Text>
        </View>
      </View>
    </View>
  );
};



export const ProfileButtons = ({id,mobile,my_id,setIsLoading,userData}) => {
 
  const navigation = useNavigation();
  const [followDone, setFollowDone] = useState(false);   
  const [search_firebase_user, search_setFirebase_user] = useState([]);
  
  const FollowOrNot = async()=>{
     const result = await getData(`follow-or-not?my_id=${my_id}&friend_id=${id}`);
     setFollowDone(result==1?true:false)
  }

  const FirebaseUserDetail = async()=>{
    setIsLoading(true)
    const userCheck = await firestore()
    .collection('users')
    .where('mobileNo','==',mobile)
    .get();
    const studentDetail = new Array();
    userCheck.forEach((doc) => {
      let result = doc.data() ;
      result.FireBase_userid = doc. id;
      studentDetail.push (result);
      });
      setIsLoading(false)
      search_setFirebase_user(studentDetail)
  }  
  useEffect(()=>{
    FollowOrNot();
    FirebaseUserDetail();
  },[]);


  const followByMe=async()=>{
  setIsLoading(true)
  const body={user_id:id,my_id:my_id,
    firebase_my_id:userData.id,
    firebase_user_id:search_firebase_user[0].FireBase_userid}  
   try {
    await FollowThis({
      loginUserId:userData.id,
      searchUserID:search_firebase_user[0].FireBase_userid,
      searchMobile:search_firebase_user[0].mobileNo,
      searchName:search_firebase_user[0].fullname,
      searchProfile:search_firebase_user[0].profileImg,
      myUserId:userData.id,
      myMobile:userData.mobileNo,
      myName:userData.fullname,
      myProfile:userData.profileImg
    })
    const result = await postData('follow-by-me',body)
    console.log(result);
    setIsLoading(false)
    setFollowDone(!followDone)
   } catch (error) {
    console.log(error)
   }

  }

  const startChat=async({item})=>{
    console.log(item)
    const combinedId =
    userData.id > item[0].FireBase_userid
        ? userData.id+'-'+item[0].FireBase_userid
        : item[0].FireBase_userid +'-'+ userData.id;
        const chatrooms = firestore()
        .collection(`users/${userData.id}/friend`).doc(`${combinedId}`);
         const chatCheck = await chatrooms.get();    
         if (!chatCheck.exists) {
            navigation.navigate('ChatWithUser',{item:item,combinedId:combinedId,myId:userData.id})
         }else{
          navigation.navigate('ChatWithUser',{item:item,combinedId:combinedId,myId:userData.id})
         }
  }

  return (
    <>
      {id === 0 ? (
        <View
          style={{
            width: '100%',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-evenly',
            paddingVertical: 5,
          }}>
          <TouchableOpacity
            onPress={() =>{}}
            style={{
              width: '100%',
            }}>
            <View
              style={{
                width: '100%',
                height: 35,
                borderRadius: 5,
                borderColor: '#DEDEDE',
                borderWidth: 1,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 14,
                  letterSpacing: 1,
                  opacity: 0.8,
                  color:config.defaultFontColor, 
                }}>
                Edit Profile
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      ) : (
        <View
          style={{
            width: '100%',
            flexDirection: 'row',
            justifyContent: 'space-evenly',
            alignItems: 'center',
          }}>
          <TouchableOpacity
            onPress={() => followByMe()}
            style={{width: '42%'}}>
            <View
              style={{
                width: '100%',
                height: 35,
                borderRadius: 5,
                backgroundColor: followDone ? null : COLORS.green2,
                borderWidth: followDone ? 1 : 0,
                borderColor: COLORS.green2,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Text style={{color: followDone ? config.defaultFontColor : 'white'}}>
                {followDone ? 'Following' : 'Follow'}
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={()=>startChat({item:search_firebase_user})}
            style={{
              width: '42%',
              height: 35,
              borderWidth: 1,
              borderColor: COLORS.green2,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: 5,
            }}>
            <Text style={{color:config.defaultFontColor}}>Message</Text>
          </TouchableOpacity>
        </View>
      )}
    </>
  );
};