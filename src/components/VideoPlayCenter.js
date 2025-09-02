import { StyleSheet, TouchableOpacity, Image, Text, View } from 'react-native'
import React, { memo, useRef, useCallback, useState, useEffect } from 'react'
import { useIsFocused } from '@react-navigation/native';
import Video from 'react-native-video';
import Ionic from 'react-native-vector-icons/Ionicons';
import {
  InCenterConsumer
} from "@n1ru4l/react-in-center-of-screen";
import config from '../config';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import COLORS from './Color';
import { useNavigation } from '@react-navigation/native';
import Share from 'react-native-share';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import Loader from './Loader';
import { postData } from '../helpers/axios';

const VideoPlayCenter = ({ userData, mute, setMute, item, commentLikeOrNot }) => {

  const navigation = useNavigation()
  const VideoPlayer = useRef(null);
  const isFocused = useIsFocused();
  const [isloading, setIsLoading] = useState(false);
  const onLoadStart = () => {

    // console.log('onLoadStart');
  }
  const onLoadEnd = () => {
    console.log('onLoadEnd');
    setThumbnail_hide(false)
  }
  const onBuffer = () => {

  }

  const onError = () => {

  }
  const sharePost = async (data) => {
    const options = {
      message: `${item.user_name} send you a post.`,
      url: data,
      email: userData.emailId,
      subject: 'Post Share',
      recipient: item.mobile,
    };

    try {
      const res = await Share.open(options);
      console.log(res);
    } catch (err) {
      console.log(err);
    }
  }
  const [commentLike, setCommentLike] = useState(commentLikeOrNot)
  const [likeCount, setLikeCount] = useState(item.like_count)
  const GetLikeStatus = useCallback(() => {
    if (commentLike) {
      return <AntDesign name='heart' color={COLORS.red} style={{
        paddingRight: 10,
      }} size={responsiveFontSize(2.5)} />
    }
    else {
      return <AntDesign name='hearto' color={config.defaultFontColor} style={{
        paddingRight: 10,
      }} size={responsiveFontSize(2.5)} />

    }
  }, [commentLike]);

  const PostLike = async (id) => {
    setIsLoading(true)
    try {
      let bodyData = {
        user_id: userData.id,
        post_user_id: item?.user_id,
        post_id: item?.postId,
        notification: `${userData?.webData?.data?.detail?.name} like you post`, thumbnail: item?.thumbnail
      }
      const postLikeCount = await postData('post-like', bodyData)
      setLikeCount(postLikeCount?.data?.post_like_count)
      setCommentLike(!commentLike)
      setIsLoading(false)
    } catch (error) {
      console.log(error);
      setIsLoading(false)
    }
  }

  const LikeByYou = useCallback(() => {
    if (commentLike) {
      return (commentLike > 0 && <Text style={{ color: config.defaultFontColor }}>
        Liked by you and {likeCount} others
      </Text>)
    }
    else {
      return (commentLike > 0 && <Text style={{ color: config.defaultFontColor }}>
        Liked by {likeCount} others
      </Text>)
    }
  }, [commentLike])



  const [thumbnail_hide, setThumbnail_hide] = useState(true)

  const Thumbnail = ({ thumbnail }) => {
    return (<Image source={{ uri: thumbnail }} style={StyleSheet.absoluteFill} />)
  }

  return (<View style={{ backgroundColor: config.backgroundColor }}>
    <View
      style={{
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
        <TouchableOpacity onPress={() =>
          navigation.navigate('FriendProfile', { id: item.user_id, name: item.name, photo: item.photo, mobile: item.mobile })
        } style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Image
            source={{ uri: `${item.user_photo}` }}
            style={{ width: 40, height: 40, borderRadius: 100 }}
          />
          <View style={{ paddingLeft: 5, flexDirection: 'column' }}>
            <Text style={{ textTransform: 'capitalize', fontSize: responsiveFontSize(2), color: config.defaultFontColor, fontWeight: '600' }}>
              {item.user_name}
            </Text>
            <Text style={{ width: 100, fontSize: responsiveFontSize(1.6), color: config.defaultFontColor }}>
              {item.time_ago}
              <Ionic name="time-outline" size={responsiveFontSize(1.6)} />
            </Text>
          </View>
        </TouchableOpacity>
        {/* <Feather name="more-vertical"  size={responsiveFontSize(1.6)} color={config.defaultFontColor} /> */}
      </View>
      <View
        style={{
          position: 'relative',
          justifyContent: 'center',
          alignItems: 'center',
          width: responsiveWidth(100),
          height: responsiveHeight(52.5)
        }}>
        <InCenterConsumer>
          {({ isInCenter }) =>
            <>
              {/* {item.type == 'image' ?
                <>
                  <Image
                    source={{ uri: `${item.url}` }}
                    resizeMode='contain'
                    style={StyleSheet.absoluteFill}
                  />
                </> :
                <>
                  <Thumbnail thumbnail={`${item.thumbnail}`} />
                  <Video
                    paused={(!isFocused) == false ? isInCenter ? false : true : (!isFocused)}
                    ref={VideoPlayer}
                    source={{ uri: `${item.url}` }}
                    style={StyleSheet.absoluteFill}
                    resizeMode='cover'
                    playInBackground={false}
                    muted={mute}
                    onLoadStart={onLoadStart}
                    onLoad={onLoadEnd}
                    onBuffer={onBuffer}
                    onError={onError}
                    repeat={true}
                  />
                  <TouchableOpacity style={{ backgroundColor: COLORS.transprant, borderRadius: responsiveFontSize(4), position: 'absolute', right: 7, bottom: 7 }} onPress={() => setMute(!mute)}>
                    {mute ?
                      <Ionic name="volume-mute-sharp" size={responsiveFontSize(4)} /> :
                      <Ionic name="volume-medium-sharp" size={responsiveFontSize(4)} />}
                  </TouchableOpacity>
                </>
              } */}

              {item.type === 'post' || item.type === 'image' ? (
                <>
                  <Image
                    source={{ uri: item.url }}
                    resizeMode="contain"
                    style={StyleSheet.absoluteFill}
                  />
                </>
              ) : (
                <>
                  <Thumbnail thumbnail={item.thumbnail} />
                  <Video
                    paused={!isFocused ? true : !isInCenter}
                    ref={VideoPlayer}
                    source={{ uri: item.url }}
                    style={StyleSheet.absoluteFill}
                    resizeMode="cover"
                    playInBackground={false}
                    muted={mute}
                    onLoadStart={onLoadStart}
                    onLoad={onLoadEnd}
                    onBuffer={onBuffer}
                    onError={onError}
                    repeat
                  />
                  <TouchableOpacity
                    style={{
                      backgroundColor: COLORS.transprant,
                      borderRadius: responsiveFontSize(4),
                      position: 'absolute',
                      right: 7,
                      bottom: 7,
                    }}
                    onPress={() => setMute(!mute)}
                  >
                    {mute ? (
                      <Ionic name="volume-mute-sharp" size={responsiveFontSize(4)} />
                    ) : (
                      <Ionic name="volume-medium-sharp" size={responsiveFontSize(4)} />
                    )}
                  </TouchableOpacity>
                </>
              )}


            </>
          }
        </InCenterConsumer>
      </View>

      {/* button */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingHorizontal: 12,
          paddingVertical: 15,
        }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>

          <TouchableOpacity onPress={() => PostLike({ postId: item?.postId, like: item?.likes })} >
            <GetLikeStatus />
          </TouchableOpacity>


          <TouchableOpacity onPress={() => navigation.navigate('Comment', { item: item })}>
            <Ionic
              name="chatbubble-outline"
              style={{ fontSize: 20, paddingRight: 10, color: config.defaultFontColor }}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => sharePost(`${item.url}`)}>
            <Feather name="navigation" style={{ fontSize: 20, color: config.defaultFontColor }} />
          </TouchableOpacity>
        </View>

      </View>

      <View style={{ paddingHorizontal: 15, paddingBottom: 10 }}>

        <LikeByYou />

        <Text
          style={{
            fontWeight: '700',
            fontSize: 14,
            paddingVertical: 2,
            color: config.defaultFontColor
          }}>
          If enjoy the this ! Please like this :)
        </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Comment', { item: item })}>
          <Text style={{ opacity: 0.4, paddingVertical: 2, color: config.defaultFontColor }}>
            View all comments
          </Text>
        </TouchableOpacity>

      </View>
      {/* button */}
    </View>
    <Loader visible={isloading} />
  </View>)

}

export default memo(VideoPlayCenter)

const styles = StyleSheet.create({})