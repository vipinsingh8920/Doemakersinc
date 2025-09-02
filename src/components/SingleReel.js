import React, {useRef, useState} from 'react';
import {View, Text, Dimensions, TouchableOpacity, Image} from 'react-native';
import Video from 'react-native-video';
import Ionic from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import useAuth from '../store/useAuth';
import config from '../config';
import COLORS from './Color';
import firestore from '@react-native-firebase/firestore';
import { useNavigation } from '@react-navigation/native';
import Share from 'react-native-share';
import { useIsFocused } from '@react-navigation/native';

const SingleReel = ({item, index, currentIndex}) => {
//  console.log('singleReel',index, currentIndex);
  const navigation = useNavigation();
  const userData = useAuth((state) => state.user);
 
  const screenIsFocused = useIsFocused();
 
  console.log(index)

  function PostLike(data){

    let userDetail = {
      user_id: userData.id,
      user_name: userData.fullname,
      user_profile: userData.profileImg,
      postId: data.postId,
      created_at:new Date(),
    }
    let tempLikes = data.like;
    if(tempLikes.length>0){
     tempLikes.map(item1=>{
       if(item1==userData.id){
        const index = tempLikes.indexOf(item1);
        if(index>-1){
        tempLikes.splice(index,1);

        firestore()
    .collection(`post/${data.postId}/likes`)
    .where('postId', '==', data.postId)
    .where('user_id', '==', userData.id)
    .get()
    .then((querySnapshot) => {
      querySnapshot.forEach(async(snapshot) => {
          await firestore().collection(`post/${data.postId}/likes`).doc(`${snapshot.id}`).delete(); 
      })
     });

            
        }
       }
       else{
        tempLikes.push(userData.id);
          firestore()
          .collection(`post/${data.postId}/likes`)
          .add(userDetail)
          .then( async() => {
            const query = firestore().collection(`post/${data.postId}/likes`);
            const snapshot = await query.get();
            const commentCount = snapshot.size;
            firestore()
            .doc(`post/${data.postId}`)
            .update({
              like_count:commentCount,
            });
            console.log('like added!');
          }).catch((error)=>{
            console.log(error.message);
          });
      }
     });
    }
    else{
      tempLikes.push(userData.id);
        firestore()
          .collection(`post/${data.postId}/likes`)
          .add(userDetail)
          .then( async() => {
            const query = firestore().collection(`post/${data.postId}/likes`);
            const snapshot = await query.get();
            const commentCount = snapshot.size;
            firestore()
            .doc(`post/${data.postId}`)
            .update({
              like_count:commentCount,
            });
            console.log('like added!');
          }).catch((error)=>{
            console.log(error.message);
          });
    }
  
    firestore()
     .collection(`post`).doc(`${data.postId}`)
     .update({
      likes:tempLikes
     }).then(()=>{
      console.log('comment like')
     }).catch(error=>{
      console.log(error.message)
     })
     setLike(!like)
  }

  const share = async (share) => {
    const options = {
      message:
        'Deserunt ea sint magna dolor incididunt sit culpa id laborum cupidatat commodo do sint.',
      url: share,
      email: 'codes.sg@gmail.com',
      subject: 'Eiusmod esse veniam esse.',
      recipient: '919988998899',
    };

    try {
      const res = await Share.open(options);
      console.log(res);
    } catch (err) {
      console.log(err);
    }
  };

  const windowWidth = Dimensions.get('window').width;
  const windowHeight = Dimensions.get('window').height;

  const videoRef = useRef(null);

  const onBuffer = buffer => {
    console.log('buffring', buffer);
  };
  const onError = error => {
    console.log('error', error);
  };

  const [mute, setMute] = useState(false);

  const [like, setLike] = useState(item.isLike);
  function nFormatter(num, digits) {
    const lookup = [
      { value: 1, symbol: "" },
      { value: 1e3, symbol: "k" },
      { value: 1e6, symbol: "M" },
      { value: 1e9, symbol: "G" },
      { value: 1e12, symbol: "T" },
      { value: 1e15, symbol: "P" },
      { value: 1e18, symbol: "E" }
    ];
    const rx = /\.0+$|(\.[0-9]*[1-9])0+$/;
    var item = lookup.slice().reverse().find(function(item) {
      return num >= item.value;
    });
    return item ? (num / item.value).toFixed(digits).replace(rx, "$1") + item.symbol : "0";
  }

  function GetLikeStatus({likeDataUser}){
    let status = false;
    likeDataUser.map(item=>{
      if(item===userData.id){
        status=true;
      }
      else{
        status=false;
      }
    })
    if(status){
     return <AntDesign name='heart' color={COLORS.red} size={responsiveFontSize(2.5)}  />
    }
    else{
    return <AntDesign name='hearto' color={config.defaultFontColor} size={responsiveFontSize(2.5)}  />
    }
  }

  return (
    <View
      style={{
        width: windowWidth,
        height: windowHeight,
        position: 'relative',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => setMute(!mute)}
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
        }}>
        <Video
          videoRef={videoRef}
          onBuffer={onBuffer}
          onError={onError}
          repeat={true}
          resizeMode="cover"
          paused={currentIndex == index ? false : true}
          source={{uri:`${item.post_url}`}}
          muted={mute}
          style={{
            width: '100%',
            height: '100%',
            position: 'absolute',
          }}
        />
      </TouchableOpacity>
      {mute&&
      <Ionic
        name={mute?"volume-mute":"volume-high"}
        style={{
          fontSize: mute ? responsiveFontSize(3) : 0,
          color: 'white',
          position: 'absolute',
          backgroundColor: 'rgba(52,52,52,0.6)',
          padding: mute ? responsiveFontSize(1) : 0,
        }}
      />
      }
      <View
        style={{
          position: 'absolute',
          width: windowWidth,
          zIndex: 1,
          bottom: responsiveHeight(10), //edited
          padding: 10,
        }}>
        <View >
          <TouchableOpacity style={{width: 150}}>
            <View
              style={{width: 100, flexDirection: 'row', alignItems: 'center'}}>
              <View
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 100,
                  backgroundColor: 'white',
                  margin: 10,
                }}>
                <Image
                  source={{uri:`${item.user_profile}`}}
                  style={{
                    width: '100%',
                    height: '100%',
                    resizeMode: 'cover',
                    borderRadius: 100,
                  }}
                />
              </View>
              <Text style={{color: 'white', fontSize: 16}}>{item.user_name}</Text>
            </View>
          </TouchableOpacity>
          <Text style={{color: 'white',width:responsiveWidth(80), fontSize: 14, marginHorizontal: 10}}>
            {item.post_title}
          </Text>
          <View style={{flexDirection: 'row', padding: 10}}>
            <Ionic
              name="musical-note"
              style={{color: 'white', fontSize: 16}}
            />
            <Text style={{color: 'white'}}>Original Audio</Text>
          </View>
        </View>
      </View>
      <View
        style={{
          position: 'absolute',
          bottom: responsiveHeight(10), //edited
          right: 0,
          justifyContent:'center',
          alignItems:'center',
          zIndex:2,
        }}>
        <TouchableOpacity onPress={()=>PostLike({postId:item.postId,like:item.likes})}  style={{
          right:responsiveWidth(0.8),
          bottom:responsiveFontSize(0.7),
          borderRadius:responsiveFontSize(4),
          padding:responsiveFontSize(1.3),
          width:responsiveWidth(13.6),
          backgroundColor:COLORS.transprant,
          alignItems:'center'
          }}>
            <GetLikeStatus likeDataUser={item.likes}/>
          <Text style={{color: 'white'}}>{nFormatter(item.likes.length,0)}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
        onPress={()=>navigation.navigate('Comment',{postId:item.postId,count:item.comment_count})} 
        style={{
          right:responsiveWidth(0.8),
          borderRadius:responsiveFontSize(4),
          padding:responsiveFontSize(1.3),
          backgroundColor:COLORS.transprant,
          width:responsiveWidth(13.6),
          height:responsiveWidth(13.6),
          alignItems:'center',
          justifyContent:'center'
          }}
        >
          <Ionic
            name="chatbubble-ellipses-outline"
            style={{color: 'white', fontSize: 25}}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={()=>share(`${item.post_url}`)}  style={{
          right:responsiveWidth(0.8),
          top:responsiveFontSize(0.7),
          borderRadius:responsiveFontSize(4),
          padding:responsiveFontSize(1.3),
          backgroundColor:COLORS.transprant,
          width:responsiveWidth(13.6),
          height:responsiveWidth(13.6),
          alignItems:'center',
          justifyContent:'center'
          }}>
          <Ionic
            name="paper-plane-outline"
            style={{color: 'white', fontSize: 25}}
          />
        </TouchableOpacity>
        
        <View
          style={{
            width: 30,
            height: 30,
            borderRadius: 10,
            borderWidth: 2,
            borderColor: 'white',
            margin: 10,
            top:responsiveFontSize(0.7)
          }}>
          <Image
            source={{uri:`${item.user_profile}`}}
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 10,
              resizeMode: 'cover',
            }}
          />
        </View>
      </View>
    </View>
  );
};

export default SingleReel;