import { StyleSheet, ActivityIndicator, FlatList, View, Image, TouchableOpacity, Modal } from 'react-native'
import React, { useState, memo, useEffect, useCallback } from 'react'
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import useAuth from '../../../store/useAuth';
import { getData } from '../../../helpers/axios';
import ImageView from "react-native-image-viewing";
import CircularProgress from 'react-native-circular-progress-indicator';


let loaderMore = true
const ImagePost = () => {

  const userData = useAuth((state) => state.user);
  //pagination
  const [data, setData] = useState([]);
  const [skip, setSkip] = useState(1);
  const [showLoader, setShowLoader] = useState(false);
  const [visible, setIsVisible] = useState(false);
  const [image, setImage] = useState([]);

  const listFooterComponent = useCallback(() => {
    return (
      <ActivityIndicator size='large' />
    )
  }, [])
  //pagination



  const fetchImage = async () => {
    let query = `?page=${skip}&id=${userData?.webData?.data?.detail?.get_user_detail?.id}`;
    try {
      const image_result = await getData(`all-post-image${query}`);
      if (image_result.data.length == 0) {
        setShowLoader(false)
        loaderMore = false;
      }
      if (image_result?.data?.length != 0) {
        setData([...data, ...image_result?.data])
        setSkip(skip + 1);
        setShowLoader(false);
      }
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    fetchImage()
  }, []);

  const onEndReached = () => {
    if (loaderMore) {
      fetchImage()
      setShowLoader(true);
    }
  }



  const imagesRender = ({ item, index }) => {
    return (
      <View key={`tag${index}`} style={{ margin: 2 }}>
        <TouchableOpacity onPress={() => imageVide(item.image)}
          style={{
            width: responsiveWidth(32),
            height: responsiveHeight(18),
          }}>
          <Image source={{ uri: `${item.image}` }} style={{
            width: responsiveWidth(32),
            height: responsiveHeight(18)
          }} />
        </TouchableOpacity>
      </View>);
  }
  const imageVide = (image) => {
    setImage([{ uri: image }]);
    setIsVisible(true);
  }


  return (
    <>
      <FlatList
        data={data}
        renderItem={imagesRender}
        numColumns={3}
        onEndReached={onEndReached}
        ListFooterComponent={showLoader && listFooterComponent}
      // keyExtractor={item => item.id}
      />


      <View style={styles.modalview}>
        <ImageView
          images={image}
          imageIndex={0}
          visible={visible}
          onRequestClose={() => setIsVisible(false)}
        />
      </View>


    </>
  )
}

export default memo(ImagePost)

const styles = StyleSheet.create({
  modalview: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  imgview: {
    height: responsiveHeight(60),
    width: responsiveWidth(90),
    backgroundColor: "grey"
  }
})