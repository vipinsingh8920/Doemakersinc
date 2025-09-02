import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, TextInput } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionic from 'react-native-vector-icons/Ionicons';
import Octicons from 'react-native-vector-icons/Octicons';
import { responsiveFontSize, responsiveWidth, responsiveHeight } from 'react-native-responsive-dimensions'
import COLORS from './Color';
import Video from 'react-native-video';


const Post = () => {
  const postInfo = [
    {
      postTitle: 'mr shermon',
      postPersonImage: require('../storage/images/userProfile.png'),
      postImage: require('../storage/images/post1.jpg'),
      likes: 765,
      isLiked: false,
    },
    {
      postTitle: 'chillhouse',
      postPersonImage: require('../storage/images/profile5.jpg'),
      postImage: require('../storage/images/post2.jpg'),
      likes: 345,
      isLiked: false,
    },
    {
      postTitle: 'Tom',
      postPersonImage: require('../storage/images/profile4.jpg'),
      postImage: require('../storage/images/post3.jpg'),
      likes: 734,
      isLiked: false,
    },
    {
      postTitle: 'The_Groot',
      postPersonImage: require('../storage/images/profile3.jpg'),
      postImage: require('../storage/images/post4.jpg'),
      likes: 875,
      isLiked: false,
    },
  ];

  return (
    <View>
      {postInfo.map((data, index) => {
        const [like, setLike] = useState(data.isLiked);
        return (
          <View
            key={index}
            style={{
              paddingBottom: 10,
              borderBottomColor: 'gray',
              borderBottomWidth: 0.1,
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: 15,
              }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Image
                  source={data.postPersonImage}
                  style={{ width: 40, height: 40, borderRadius: 100 }}
                />
                <View style={{ paddingLeft: 5, flexDirection: 'column' }}>
                  <Text style={{ fontSize: responsiveFontSize(2.1), color: COLORS.appLogoGray, fontWeight: 'bold' }}>
                    {data.postTitle}
                  </Text>
                  <Text style={{ fontSize: responsiveFontSize(1.6), color: COLORS.appLogoGray }}>
                    9h <Ionic name="time-outline" size={responsiveFontSize(1.6)} />
                  </Text>
                </View>
              </View>
              <Feather name="more-vertical" size={responsiveFontSize(1.6)} color={COLORS.appLogoGray} />
            </View>
            <View
              style={{
                position: 'relative',
                justifyContent: 'center',
                alignItems: 'center',
              }}>

              {/* <Image
                source={data.postImage}
                style={{width: '100%', height: 400}}
              /> */}
              <Video
                paused={true}
                source={{ uri: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' }}
                style={{ width: responsiveWidth(100), height: responsiveHeight(35) }}
                resizeMode="cover"
              />

            </View>


            <View style={{
              width: '100%',
              justifyContent: 'center',
              flexDirection: 'row',
            }}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingHorizontal: 12,
                  paddingVertical: 15,
                  width: '90%',

                }}>
                <TouchableOpacity style={{ flexDirection: 'row' }} onPress={() => setLike(!like)}>
                  <AntDesign
                    name={like ? 'heart' : 'hearto'}
                    style={{
                      fontSize: 20,
                      color: like ? COLORS.red : COLORS.appLogoGray,
                    }} />
                  <Text style={{ fontSize: responsiveFontSize(2.1), color: COLORS.appLogoGray }}> Like {`10`}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{ flexDirection: 'row' }}>
                  <Feather
                    name="message-square"
                    style={{ fontSize: 20, color: COLORS.appLogoGray }}
                  /><Text style={{ fontSize: responsiveFontSize(2.1), color: COLORS.appLogoGray }}> Comment {`10`}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{ flexDirection: 'row' }}>
                  <Octicons name="paper-airplane" style={{ fontSize: 20, color: COLORS.appLogoGray }} />
                  <Text style={{ fontSize: responsiveFontSize(2.1), color: COLORS.appLogoGray }}> Send</Text>
                </TouchableOpacity>


              </View>
            </View>
            <View style={{ width: '100%', borderColor: COLORS.appLogoGray, borderTopWidth: responsiveWidth(0.5) }} />
          </View>
        );
      })}
    </View>
  );
};

export default Post;