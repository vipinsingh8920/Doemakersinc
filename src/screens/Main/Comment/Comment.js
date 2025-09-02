import { StyleSheet, Text, FlatList, View, TextInput, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView, Keyboard, Alert } from 'react-native'
import React, { useState, useEffect, useCallback } from 'react'
import { Header, HeaderTitle, IconBtn, Wrapper } from '../../../components/utils'
import { responsiveFontSize, responsiveScreenFontSize } from 'react-native-responsive-dimensions'
import COLORS from '../../../components/Color'
import { commentStyle } from './Style'
import Avatar from '../../../components/Avatar'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import AntDesign from 'react-native-vector-icons/AntDesign'
import config from '../../../config'
import Loader from '../../../components/Loader'
import useAuth from '../../../store/useAuth'
import Comments from '../../../components/Comments'
import { getData, postData } from '../../../helpers/axios'

let loaderMore = true
const Comment = ({ navigation, route }) => {

  const userData = useAuth((state) => state.user);

  const [isloading, setIsLoading] = useState(false);

  const [comment, setComment] = useState('');
  const [commentId, setCommentId] = useState(0);
  const [replyingUserId, setReplyingUserId] = useState('')
  const [height, setHeight] = useState(50);
  //pagination
  const [data, setData] = useState([]);
  const [skip, setSkip] = useState(1);
  const [showLoader, setShowLoader] = useState(false);
  const listFooterComponent = useCallback(() => {
    return (
      <ActivityIndicator size='large' />
    )
  }, [])
  const fetchComment = async () => {
    setIsLoading(true)
    let query = `?page=${skip}&id=${userData.id}&postId=${route?.params?.item?.postId}`;

    try {
      const comment_result = await getData(`all-comment${query}`);
      if (comment_result.data.data.length == 0) {
        setShowLoader(false)
        setIsLoading(false)
        loaderMore = false;
      }
      if (comment_result.data.data.length != 0) {
        setData([...data, ...comment_result.data.data])
        setSkip(skip + 1);
        setShowLoader(false);
        setIsLoading(false)
      }
    } catch (error) {
      setIsLoading(false)
      console.log(error);
    }
  }

  useEffect(() => {
    fetchComment()
  }, [])

  const onEndReached = () => {
    if (loaderMore) {
      fetchComment()
      setShowLoader(true);
    }
  }
  //pagination



  const [focusedInput, setFocusedInput] = useState(true);

  const DoComment = async () => {
    setIsLoading(true)
    const comment_data = { user_id: userData.id, post_id: route.params.item.postId, comment, reply_id: commentId }
    try {
      await postData('do-comment', comment_data)
      setIsLoading(false)
      setComment('')
      setCommentId(0)
    } catch (error) {
      setIsLoading(false)
      setComment('')
    }
  }

  function ItemSeparatorComponent() {
    return (<View style={commentStyle.separator} />)
  }
  const replyToClose = () => {
    setCommentId(0)
    setComment('')
    setReplyingUserId('')
  }

  const removeComment = async (id) => {
    setIsLoading(true)
    try {
      await getData(`comment-delete?id=${id}`);
      let removeData = data.filter((val, i) => {
        if (val.id !== id) {
          return val;
        }
      })
      setData(removeData)
      setIsLoading(false)
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <Wrapper>



      <Header>
        <Left>
          <IconBtn icon={'arrowleft'} size={responsiveFontSize(3.5)}
            onPress={() => navigation.goBack()} />
          <HeaderTitle>
            Comments
          </HeaderTitle>
        </Left>
      </Header>
      <View style={commentStyle.body}>
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ index, item }) => (
            <Comments
              index={index} post_user_id={route?.params?.item?.user_id}
              item={item} commentLikeOrNot={item?.comment_likes?.comment_id === item.id ? true : false}
              user_id={userData.id}

              user_name={userData?.emailId}

              setComment={setComment} setCommentId={setCommentId}
              setReplyingUserId={setReplyingUserId}
              removeComment={removeComment} setIsLoading={setIsLoading}
            />
          )}
          listFooterComponent={showLoader && listFooterComponent}
          onEndReached={onEndReached}
          ItemSeparatorComponent={ItemSeparatorComponent}

        />
        {commentId > 0 &&
          <View style={{ borderRadius: 4, width: '100%', alignItems: 'center', height: 40, backgroundColor: COLORS.transprant }}>
            <View style={{ width: '95%', height: 40, alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: config.defaultFontColor }}>Replying to {replyingUserId}</Text>
              <TouchableOpacity onPress={() => replyToClose()}>
                <AntDesign name={'close'} size={20} color={config.defaultFontColor} />
              </TouchableOpacity>
            </View>
          </View>}
        <View style={commentStyle.commentBox}>
          <View style={commentStyle.avatar}>
            <Avatar
              source={{ uri: userData.profileImg ? userData.profileImg : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3w2XaAVLxMp_ZmfnIridfoNBq_6D2hkMGeA&usqp=CAU' }} />
          </View>
          <View>

            <TextInput
              placeholder="type a comment"
              placeholderTextColor={COLORS.black}
              multiline={true}
              onContentSizeChange={(e) => setHeight(e.nativeEvent.contentSize.height)}
              style={commentStyle.commentInput}
              value={comment}
              autoFocus={focusedInput}
              onChangeText={(val) => setComment(val)}
            />
          </View>

          <TouchableOpacity style={commentStyle.sendButton} onPress={() => DoComment()}>
            <FontAwesome name="send" size={responsiveFontSize(3.5)} color={config.defaultFontColor} />
          </TouchableOpacity>
        </View>
      </View>

      <Loader visible={isloading} />



    </Wrapper>
  )
}

export default Comment

const styles = StyleSheet.create({})