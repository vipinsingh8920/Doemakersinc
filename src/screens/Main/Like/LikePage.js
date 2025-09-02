import { StyleSheet, Text, View,FlatList,TouchableOpacity } from 'react-native'
import React,{useEffect,useState} from 'react'
import { Header, HeaderTitle, IconBtn, Left, Wrapper } from '../../../components/utils'
import { responsiveFontSize } from 'react-native-responsive-dimensions'
import { commentStyle } from './Style'
import Loader from '../../../components/Loader'
import moment from 'moment'
import {fetchLikeData,fetchMoreLikeData } from './Controller'
import useAuth from '../../../store/useAuth'
import Avatar from '../../../components/Avatar'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import config from '../../../config'

const LikePage =({ navigation, route }) => {


  const userData = useAuth((state) => state.user);

  const { postId, count } = route.params;

  const[loadComment,setLoadComment]=useState(false)
  const [isloading, setIsLoading] = useState(false);
   //pagination
   const [allLikeData,setAllLikeData]=useState(new Array());
   const [startAfter, setStartAfter]=useState(Object);
   const [lastVideo, setLastVideo]=useState(false);
   const [videoPerLoad] = useState(5);
 
   async function fetcData(){
     if(!lastVideo){
     const videoData = await fetchLikeData(startAfter,videoPerLoad,postId)
     setAllLikeData([...allLikeData, ...videoData.allVideo]);
     setStartAfter(videoData.lastVisible);
     videoData.allVideo.length==0?setLastVideo(true):setLastVideo(false);
     setIsLoading(false)
     }
     setIsLoading(false)
   }
   async function fetcMoreData(){
     if(!lastVideo){
     const videoData = await fetchMoreLikeData(startAfter,videoPerLoad,postId)
     setAllLikeData([...allLikeData, ...videoData.allVideo]);
     setStartAfter(videoData.lastVisible);
     videoData.allVideo.length==0?setLastVideo(true):setLastVideo(false);
     }
   }
    useEffect(()=>{
     console.log('f')
     setIsLoading(true)
     fetcData()
   },[loadComment]);
   //pagination
   function ItemSeparatorComponent(){
    return (<View style={commentStyle.separator} />)
  }
   function renderItem({item}){
    let likeData={
       postId,
       commentId:item.postId,
       commentLike:item.likes, 
       userID:userData.id
      }
    return(
      <View style={commentStyle.commentMessage}>
        <Avatar
          source={{ uri: `${item.user_profile}` }} />
        <View style={commentStyle.UserName}>
          <View style={commentStyle.deleteComment}>
          <Text style={commentStyle.nametitle}>
            {item.user_name?item.user_name:`Doemakersinc`}
          </Text>
          </View>
          <Text style={commentStyle.commentMessageText}>
          {moment.utc(item.created_at.toDate()).local().startOf('seconds').fromNow()}
          </Text>
        </View>
        <TouchableOpacity onPress={()=>likeComment(likeData)} style={commentStyle.commentLike}>
        <Text style={commentStyle.commentLikeCount}>Follow</Text>
         
        </TouchableOpacity>
      </View>
      )
  }
  return (
    <Wrapper>
        <Header>
            <Left>
               <IconBtn icon={'arrowleft'} size={responsiveFontSize(3.5)}
             	  onPress={() => navigation.goBack()} />
                  <HeaderTitle>
                    Likes
                  </HeaderTitle>
            </Left>
        </Header>
        <View style={commentStyle.body}>
      <FlatList
        data={allLikeData}
        keyExtractor={(item)=>item.postId}
        renderItem={renderItem}
        onEndReached={fetcMoreData}
        ItemSeparatorComponent={ItemSeparatorComponent}
      />
      </View>

      <Loader visible={isloading} />
    </Wrapper>
  )
}

export default LikePage

const styles = StyleSheet.create({})