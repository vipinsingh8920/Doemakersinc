import { StyleSheet, ActivityIndicator,FlatList, View, Image, TouchableOpacity } from 'react-native'
import React,{useState,memo,useEffect,useCallback} from 'react'
import {responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { getData } from '../../../helpers/axios';
import friendId from '../../../store/friendId';
let loaderMore=true
const FriendImagePost = () => {

const fndId = friendId((state) => state.friend_id);

console.log('idcheck',fndId);
//pagination
  const [data, setData]=useState([]);
  const [skip, setSkip]=useState(1);
  const [showLoader,setShowLoader]= useState(false);
  const listFooterComponent = useCallback(()=>{
    return(
        <ActivityIndicator  size='large' />
    )
  },[])
//pagination

const fetchImage = async()=>{
  let query = `?page=${skip}&id=${fndId}`;
  try{
  const image_result = await getData(`all-post-image${query}`);
  if(image_result.data.length==0){
    setShowLoader(false)
    loaderMore = false;
   } 
  if(image_result.data.length!=0){
  setData([...data, ...image_result.data])
  setSkip(skip+1);
  setShowLoader(false);
  }
  }catch(error){
    console.log(error); 
  }
  } 

useEffect(()=>{
  fetchImage()
},[])

const onEndReached=()=>{
  if(loaderMore){
    fetchImage()
   setShowLoader(true);
}
}


  const imagesRender=({item,index})=>{
    return(
    <View key={`tag${index}`} style={{margin:2}}>
    <TouchableOpacity onPress={()=>imageVide(item.image)}
      style={{
        width: responsiveWidth(32),
        height: responsiveHeight(18),
      }}>
      <Image source={{uri:`${item.image}`}}  style={{
        width: responsiveWidth(32),
        height: responsiveHeight(18)
      }} />
      </TouchableOpacity>
  </View>);
  }
  const imageVide=(image)=>{
    setmodelImageView(true)
    setImageUrl(image)
  }
  function backHome(){
    setmodelImageView(false)
    setImageUrl('')
}
  return (
      <FlatList
      data={data}
      renderItem={imagesRender}
      numColumns={3}
      onEndReached={onEndReached}
      ListFooterComponent={showLoader&&listFooterComponent}
    />
  )
}

export default FriendImagePost

const styles = StyleSheet.create({})