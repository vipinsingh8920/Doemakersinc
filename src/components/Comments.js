import {Text, View,TouchableOpacity,ActivityIndicator } from 'react-native'
import React,{memo, useCallback, useState} from 'react'
import { commentStyle } from '../screens/Main/Comment/Style'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import AntDesign from 'react-native-vector-icons/AntDesign'
import COLORS from './Color'
import Avatar from './Avatar'
import { responsiveFontSize } from 'react-native-responsive-dimensions'
import config from '../config'
import moment from 'moment'
import { WebURL, getData, postData } from '../helpers/axios'
import ViewMoreReply from './ViewMoreReply'

const Comments = ({index,post_user_id,item,commentLikeOrNot,user_id,user_name,setComment,setCommentId,setReplyingUserId,removeComment,setIsLoading}) => {

  const[commentLike,setCommentLike]=useState(commentLikeOrNot)
  const[likes_all_count,setLikes_All_Count]=useState(item.likes_count)
  const [commentAllReply,setCommentAllReply]=useState([])
  const removeCommentChild=async(id)=>{
    setIsLoading(true)
    try {
      await getData(`comment-delete?id=${id}`);
      let removeData = commentAllReply.filter((val,i)=>{
        if(val.id !==id){
          return val;
        }
    })
    setCommentAllReply(removeData)
    setIsLoading(false)
    } catch (error) {
      console.log(error);
    }
   }

  const GetLikeStatus=useCallback(()=>
    {
      if(commentLike){
        return <>
            <AntDesign name='heart' style={{color:COLORS.red, fontSize: 25}}   />
              <Text style={commentStyle.commentLikeCount}>{likes_all_count}</Text>
             </>
      }
      else{
        return <>
             <AntDesign name='hearto' style={{color: config.defaultFontColor, fontSize: 25}}   />
             <Text style={commentStyle.commentLikeCount}>{likes_all_count}</Text>
            </>
      }
    },[commentLike]);



  const fetchMoreComment = async(reply_id)=>{
    setIsLoading(true)
    let query = `?id=${user_id}&reply_id=${reply_id}`;
    try{
    const comment_result = await getData(`view-more-comment${query}`);
    setCommentAllReply(comment_result.data.data)
    setIsLoading(false)
    }catch(error){
      setIsLoading(false)
      console.log(error); 
    }
  } 



    const likeComment=async(id)=>{
      setIsLoading(true)
     try {
      let bodyData = {user_id:user_id,comment_id:id,post_user_id:post_user_id,post_id:item.post_id,notification:`${user_name} like you comment`}
       await postData('comment-like',bodyData) 
      if(commentLike){
        setLikes_All_Count(parseInt(likes_all_count)-1)
       }else{
        setLikes_All_Count(parseInt(likes_all_count)+1)
       }
      setCommentLike(!commentLike)
      setIsLoading(false)
     } catch (error) {
      setIsLoading(false)
     }
  
    }
    const commentReply=()=>{
      setComment(`@${item.users.name?item.users.name:`Doemakersinc`} `)
      setReplyingUserId(`${item.users.name?item.users.name:`Doemakersinc`}`)
      setCommentId(item.id)
    }


    let profileImage = item.users.photo?item.users.photo:`${WebURL}public/AppImage/profile.jpg`;
  return(
    <>
    <View style={commentStyle.commentMessage}>
      <Avatar
        source={{ uri: `${profileImage}` }} />
      <View style={commentStyle.UserName}>
        <View style={commentStyle.deleteComment}>
        <Text style={commentStyle.nametitle}>
          {item.users.name?item.users.name:`Doemakersinc`}
          {' '}
          {moment.utc(item.created_at).local().startOf('seconds').fromNow()}
        </Text>
        {item.user_id==user_id&&
        <TouchableOpacity onPress={()=>removeComment(item.id)} style={commentStyle.trash}>
        <FontAwesome name="trash" size={responsiveFontSize(1.4)} color={config.defaultFontColor} />
        </TouchableOpacity>}
        </View>
        <Text style={commentStyle.commentMessageText}>
         {item.comment}
        </Text>
        <TouchableOpacity style={{width:40}} onPress={()=>commentReply()}>
        <Text style={commentStyle.commentReply}>
          Reply
        </Text>
        </TouchableOpacity>
         {item.replies_count>0&&
          <TouchableOpacity style={{marginLeft:52}} onPress={()=>fetchMoreComment(item.id)}>
          <Text style={commentStyle.commentReply}>
            {`View ${item.replies_count} more reply`}
          </Text>
          </TouchableOpacity>
         }
      </View>
      <TouchableOpacity onPress={()=>likeComment(item.id)} style={commentStyle.commentLike}>
        <GetLikeStatus /> 
      </TouchableOpacity>
    </View>
        
      <View style={{paddingLeft:20,paddingTop:7}}>
      {commentAllReply?.map((ele,index)=>{
      return <ViewMoreReply key={ele.id}  index={index} post_user_id={post_user_id} item={ele} commentLikeOrNot={ele?.comment_likes?.comment_id===ele.id?true:false}   user_id={user_id} user_name={user_name} setComment={setComment} setCommentId={setCommentId} setReplyingUserId={setReplyingUserId}  removeCommentChild={removeCommentChild} setIsLoading={setIsLoading}  />
      })}
      </View> 
    </>
    )
}

export default memo(Comments)

