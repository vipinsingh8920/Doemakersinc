import { StyleSheet, TextInput, Image, Alert, View, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { Btn, Header, HeaderTitle, IconBtn, Left, Wrapper } from '../../../components/utils'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import config from '../../../config'
import COLORS from '../../../components/Color'
import { DocumentUplod } from '../../../helpers/axios'
import { PostUpload } from '../../../utils/FirestoreFunction'
import useAuth from '../../../store/useAuth'
import Loader from '../../../components/Loader'
import { showMessage } from "react-native-flash-message";

const PostUploadComponent = ({ typeUpload, postResult, postType, videoThumbnail, setPostUploadData }) => {
  const [caption, setCaption] = useState('');
  const user = useAuth((state) => state.user);
  const [isLoading, setIsLoading] = useState(false);


  const PostShare = async () => {
    setIsLoading(true)
    let imgpath = '';
    let thumbnail = '';
    if (postType == 'video') {
      imgpath = await DocumentUplod(postResult, 'video')
      thumbnail = await DocumentUplod(videoThumbnail, 'image')
    }
    else {
      imgpath = await DocumentUplod(postResult, 'image')
    }
    
    await PostUpload({
      user_id: user?.webData?.data?.detail?.get_user_detail?.id,
      name: user?.fullname ? user.fullname : "Hello User",
      post_type: postType,
      type: typeUpload,
      thumbnail: thumbnail != '' ? thumbnail?.data : '',
      url: imgpath?.data,
    }
    )
    setPostUploadData(false);
    setIsLoading(false)
    showMessage({
      type: 'success',
      icon: 'success',
      message: `Post has been uploaded successfully.`
    })
  }


  const postDiscard = () => {
    Alert.alert(
      'Discard post',
      'Do you want to discard this post?',
      [
        { text: 'Yes', onPress: () => setPostUploadData(false) },
        {
          text: 'No',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
      ],
      { cancelable: false },
    );

  }
  return (
    <Wrapper>
      <Header>
        <Left>
          <IconBtn icon={'arrowleft'} size={responsiveFontSize(3.5)}
            onPress={() => postDiscard()} />
          <HeaderTitle>New Post</HeaderTitle>
        </Left>
      </Header>
      <ScrollView automaticallyAdjustKeyboardInsets={true} style={{ flexGrow: 1 }}>
        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
          <Image style={styles.postThumbnail} source={{ uri: `${videoThumbnail}` }} />
        </View>
        <TextInput
          placeholder="Write a caption.."
          defaultValue={caption}
          onChangeText={(caption) => setCaption(caption)}
          placeholderTextColor={config.defaultFontColor}
          multiline={true}
          // autoFocus={false}
          numberOfLines={4}
          style={[styles.textBox, styles.textArea]}
        />

        <Btn
          label={'Share'}
          onPress={() => PostShare()}
          style={{ backgroundColor: COLORS.green2 }}
        />
      </ScrollView>
      <Loader visible={isLoading} />
    </Wrapper>
  )
}

export default PostUploadComponent

const styles = StyleSheet.create({
  postThumbnail: {
    marginTop: responsiveHeight(2),
    borderRadius: responsiveFontSize(1),
    width: responsiveWidth(65),
    height: responsiveHeight(60)
  },
  textBox: {
    marginTop: responsiveFontSize(2.5),
    marginBottom: responsiveHeight(4),
    fontSize: responsiveFontSize(2.3),
    color: config.defaultFontColor,
    borderWidth: responsiveHeight(0.2),
    borderRadius: responsiveWidth(1),
    textAlignVertical: 'top',
    borderColor: config.defaultBottomBtnColor,
    ...Platform.select({
      ios: {
        height: responsiveHeight(5),
      }
    }),
  },
  textArea: {
    height: responsiveHeight(7),
    ...Platform.select({
      ios: {
        height: responsiveHeight(10),
        padding: 10,
      }
    }),
  }
})