import { StyleSheet, SafeAreaView, Dimensions, ActivityIndicator, Modal, FlatList, View } from 'react-native'
import React, { useEffect, useState, useCallback } from 'react'
import Stories from '../../components/Stories';
import UserDetail from './UserDetail';


import {
  OffsetYProvider,
  IndexProvider,
} from "@n1ru4l/react-in-center-of-screen";
import config from '../../config';
import VideoPlayCenter from '../../components/VideoPlayCenter';
import { getData } from '../../helpers/axios';
import useAuth from '../../store/useAuth';
import { useIsFocused } from '@react-navigation/native';

const { height: windowHeight } = Dimensions.get("window");

const boxHeight = windowHeight - 200;

let loaderMore = true
const HomeScreen = ({ navigation }) => {
  const isFocused = useIsFocused();
  const [mute, setMute] = useState(true)
  const [updateUserDetail, setUpdateUserDetail] = useState(false)

  const userData = useAuth((state) => state.user);



  // useEffect(() => {
  //   if (userData?.webData?.data?.detail?.name == null || userData?.webData?.data?.detail?.name == '' || userData.webData.data.detail.email == '' || userData.webData.data.detail.email == null) {
  //     setUpdateUserDetail(true);
  //   }
  // }, [isFocused, updateUserDetail])


  //pagination
  const [data, setData] = useState([]);
  const [skip, setSkip] = useState(1);
  const [showLoader, setShowLoader] = useState(false);
  const [storyData,setStoryData] = useState([]);

  const listFooterComponent = useCallback(() => {
    return (
      <ActivityIndicator style={styles.footer} size='large' />
    )
  }, [])
  //pagination

  const fetchPost = async () => {
    let query = `?page=${skip}&id=${userData?.webData?.data?.detail?.id}`;
    try {
      const friend_result = await getData(`home-page-post${query}`);
      if (friend_result.data.length == 0) {
        setShowLoader(false)
        loaderMore = false;
      }
      if (friend_result.data.length != 0) {
        let Sdata=friend_result.data.filter(item=>item.type==='story');
        let otherData=friend_result.data.filter(item=>item.type!=='story');
        setData([...data, ...friend_result.data])
        setSkip(skip + 1);
        setShowLoader(false);
      }
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    fetchPost()
  }, [isFocused])

  const onEndReached = () => {
    if (loaderMore) {
      fetchPost()
      setShowLoader(true);
    }
  }


  return (
    <SafeAreaView style={{ backgroundColor: config.backgroundColor }}>
      <OffsetYProvider
        columnsPerRow={1}
        listItemHeight={boxHeight}
        centerYStart={0}
        centerYEnd={windowHeight - 200}
      >
        {({ setOffsetY }) => (
          <FlatList
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={<Stories photo={data?.[0]?.photo} />}
            ListFooterComponent={showLoader && listFooterComponent}
            onEndReached={onEndReached}
            data={data}
            onScroll={ev => {
              setOffsetY(ev.nativeEvent.contentOffset.y);
            }}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ index, item }) => (
              <IndexProvider index={index}>
                {() => <VideoPlayCenter userData={userData} mute={mute} setMute={setMute} item={item} commentLikeOrNot={item?.like_or_not === item.postId ? true : false} />}
              </IndexProvider>
            )}
          />
        )}
      </OffsetYProvider>
      <Modal visible={updateUserDetail}>
        <View style={{ backgroundColor: config.backgroundColor, flex: 1 }}>
          <UserDetail setUpdateUserDetail={setUpdateUserDetail} />
        </View>
      </Modal>
    </SafeAreaView>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  videoBackground: {
    height: boxHeight - 100,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0

  }
})

