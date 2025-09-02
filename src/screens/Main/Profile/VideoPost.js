import { StyleSheet, ActivityIndicator, FlatList, View, TouchableOpacity, ImageBackground, Modal } from 'react-native'
import React, { useState, useEffect, memo, useCallback } from 'react'
import { responsiveWidth, responsiveHeight, responsiveFontSize } from 'react-native-responsive-dimensions';
import { useNavigation } from '@react-navigation/native';
import useAuth from '../../../store/useAuth';
import { getData } from '../../../helpers/axios';
import AntDesign from 'react-native-vector-icons/AntDesign'
import COLORS from '../../../components/Color';

let loaderMore = true
const VideoPost = () => {

  const navigation = useNavigation()

  const userData = useAuth((state) => state.user);
  //pagination
  const [data, setData] = useState([]);
  const [skip, setSkip] = useState(1);
  const [showLoader, setShowLoader] = useState(false);
  const [videoModal,setVideoModal] = useState('');

  const listFooterComponent = useCallback(() => {
    return (
      <ActivityIndicator size='large' />
    )
  }, [])
  //pagination


  const fetchVideo = async () => {
    let query = `?page=${skip}&id=${userData?.webData?.data?.detail?.get_user_detail?.uid}`;
    try {
      const image_result = await getData(`all-post-video${query}`);
      if (image_result.data.length == 0) {
        setShowLoader(false)
        loaderMore = false;
      }
      if (image_result.data.length != 0) {
        setData([...data, ...image_result.data])
        setSkip(skip + 1);
        setShowLoader(false);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchVideo()
  }, [])

  const onEndReached = () => {
    if (loaderMore) {
      fetchVideo()
      setShowLoader(true);
    }
  }


  const VideoRender = ({ item, index }) => {
    return (
      <View key={`post${index}`} style={{ margin: 2 }}>

        <TouchableOpacity onPress={() => setVideoModal(item.url)}
          style={{
            width: responsiveWidth(32),
            height: responsiveHeight(18),
          }}>
          <ImageBackground source={{ uri: `${item.thumbnail}` }} >
            <View style={{
              width: responsiveWidth(32),
              height: responsiveHeight(18),
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: COLORS.transprant
            }} >
              <AntDesign name="playcircleo" color={COLORS.white} size={responsiveFontSize(5)} />
            </View>
          </ImageBackground>
        </TouchableOpacity>
      </View>);
  }


  return (
    <>
      <FlatList
        data={data}
        renderItem={VideoRender}
        numColumns={3}
        onEndReached={onEndReached}
        ListFooterComponent={showLoader && listFooterComponent}
      />
      {/* <Modal visible={true} animationType='slide' transparent={true} >
        <View style={styles.container}>
          <View style={styles.innerview}>

          </View>
        </View>
      </Modal> */}
    </>
  );
}

export default memo(VideoPost)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  innerview: {
    height: responsiveHeight(60),
    width: responsiveWidth(90),
    backgroundColor: "grey",
    marginBottom:responsiveHeight(-25),
    borderRadius:responsiveWidth(2)
  }
})