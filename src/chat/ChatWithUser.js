//import liraries
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Image, ImageBackground } from 'react-native';
import COLORS from '../components/Color';
import { useNavigation } from '@react-navigation/native';
import { Bubble, GiftedChat, InputToolbar, Send,Composer } from 'react-native-gifted-chat';
import { Avatar } from 'react-native-elements';
import firestore from '@react-native-firebase/firestore'
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ImagePicker from 'react-native-image-crop-picker';
import DocumentPicker from 'react-native-document-picker';
import config from '../config';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { IconBtn,Wrapper } from '../components/utils';
import RBSheet from "react-native-raw-bottom-sheet";
import {  ApiURL, postData }  from '../helpers/axios';
import InChatFileTransfer from '../components/InChatFileTransfer';
import InChatViewFile from '../components/InChatViewFile';
import moment from 'moment';
import ParsedText from 'react-native-parsed-text';
import axios from 'react-native-axios';
import Loader from '../components/Loader';
import SendAudio from './SendAudio';
import MCamera from './MCamera';
import Video from 'react-native-video';
import SoundPlayer from 'react-native-sound-player'
import AntDesign from 'react-native-vector-icons/AntDesign'
import Modal from "react-native-modal";
import * as ZIM from 'zego-zim-react-native';
import * as ZPNs from 'zego-zpns-react-native';
import ZegoUIKitPrebuiltCallService, {
  ZegoCallInvitationDialog, ZegoUIKitPrebuiltCallWaitingScreen, ZegoUIKitPrebuiltCallInCallScreen, ZegoSendCallInvitationButton,
} from '@zegocloud/zego-uikit-prebuilt-call-rn';
import useAuth from '../store/useAuth';

const ChatWithUser = (props) => {

  const refRBSheet = useRef();
  const { route } = props;
  const user = useAuth((state) => state.user);
  const navigation = useNavigation();
  const [messages, setMessages] = useState([]);
  const [lastSeen, setlastSeen] = useState('Online')
  const [isAttachImage, setIsAttachImage] = useState(false);
  const [isAttachFile, setIsAttachFile] = useState(false);
  const [imagePath, setImagePath] = useState('');
  const [filePath, setFilePath] = useState('');
  const [fileVisible, setFileVisible] = useState(false);
  const [fileUrl,setFileUrl]=useState('');
  const [viewFile,setViewFile]=useState('')
  const [isloading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [recordTime,setRecordTime]=useState('')
  const [recordingTime,setRecordingTime]=useState('')
  const [audio,setAudio]=useState('')
  const [playPause,setPlayPause]=useState(false)
  const [openCamera, setOpenCamera]=useState(false)
  const [playBackState,setPlayBackState]=useState(true)
  const [modelVideo,setModelVideo]=useState(false)
 console.log("ffffff",route.params.item[0].FireBase_userid,['jjjjjjj'],user.id);
  //call code
  useEffect(()=>{
    initService();
  },[user])
  const initService=()=>{
     ZegoUIKitPrebuiltCallService.init(
      1952424476,
      "d99c0cd4cf9424f3a34b5a7ce279e4866afd4d483efae63278114b91ffe1ba0c",
      user.id,
      user.displayName,
      [ZIM,ZPNs],
      {
        ringtoneConfig: {
          incomingCallFileName: 'zego_incoming.mp3',
          outgoingCallFileName: 'zego_outgoing.mp3',
          },
          notifyWhenAppRunningInBackgroundOrQuit: true,
          androidNotificationConfig: {
              channelID: "zego_viodeo_call",
              channelName: "zego_viodeo_call",
        },
        requireConfig:data=>{
          return{
             opHangUp:duration=>{
              console.log(duration);
              navigation.navigate('ChatWithUser')
             }
          }
        }
      }
     )
  }
//call code

  function ShowUploadDocument(filePath){
    setViewFile(filePath)
    setFileVisible(true)
  }

  function bytesToSize(bytes) {
    let i = Math.floor(Math.log(bytes) / Math.log(1000));
    let fileSize = (bytes / Math.pow(1000, i)).toFixed(2) * 1;


    if (fileSize > 10 && i > 2) {
      return false;
    }
    else {
      return true;
    }

  }

 async function  DocumentUplod(imgUri){
    setIsLoading(true)
    let formdata = new FormData();
    formdata.append(`image`, {uri: imgUri, name: 'image.jpg', type: 'image/jpeg'})
    
    const res = await axios.post(`${ApiURL}uploadData`,formdata,{headers: {
        'Accept': 'application/json',
        'Content-Type': 'multipart/form-data',
    }});
    console.log(res.data.data)
    setFileUrl(res.data.data)
    setIsLoading(false)
    }


  const DocumentPickerData = async () => { 
    try {
      const doc = await DocumentPicker.pick();
      const sizeValid = bytesToSize(doc[0].size)
      if (sizeValid) {
        console.log('done',doc);
        refRBSheet.current.close()
        setIsAttachFile(true)
        setFilePath(doc);
        DocumentUplod(doc[0].uri)
      }
      else {
        console.log('error');
      }
    }
    catch (err) {
      if (DocumentPicker.isCancel(err))
        console.log('User cancelled the upload', err);
      else
        console.log(err);
    }
  }

  const Gallery = () => {
    ImagePicker.openPicker({
    }).then(coverimg => {
      const sizeValid = bytesToSize(coverimg.size)
      if (sizeValid) {
        refRBSheet.current.close()
        setImagePath(coverimg.path)
        setIsAttachImage(true);
        console.log('done');
        DocumentUplod(coverimg.path)
      }
      else {
        console.log('error');
      }
      console.log(coverimg)
    }).catch(err => {
      console.log(err);
    });
  }

  

  const CloseAudionModel=()=>{
    setIsVisible(!isVisible)
  }

  useEffect(() => {
    // getAllMessages()
    const messageRef = firestore().collection('chatsrooms')
      .doc(route.params.combinedId)
      .collection('messages')
      .orderBy('createdAt', "desc")

    const unSubscribe = messageRef.onSnapshot((querySnap) => {
      const allmsg = querySnap.docs.map(docSanp => {
        const data = docSanp.data()
        if (data.createdAt) {
          return {
            ...docSanp.data(),
            createdAt: docSanp.data().createdAt.toDate()
          }
        } else {
          return {
            ...docSanp.data(),
            createdAt: new Date()
          }
        }

      })
      setMessages(allmsg)
    })


    return () => {
      unSubscribe()
    }


  }, [])

  const onSend = useCallback(async (messages = []) => {
    const [messageToSend] = messages;

    if (isAttachImage) { 
      const newMessage = {
        _id: messages[0]._id + 1,
        text: messageToSend.text,
        user: {
           _id: route.params.myId,
         avatar: `${route.params.item[0].profileImg}`,
        },
        image: fileUrl,
        video: '',
        audio: '',
        sentBy: route.params.myId,
        sentTo: route.params.item[0].FireBase_userid,
        createdAt: new Date(),
        sent: true,
        file: {
          url: ''
        }
      };

    setMessages(previousMessages => GiftedChat.append(previousMessages, newMessage))
      firestore().collection('chatsrooms')
      .doc(route.params.combinedId)
      .collection('messages')
      .add({ ...newMessage, createdAt: firestore.FieldValue.serverTimestamp() })

     await firestore().collection(`users/${route.params.myId}/friend`).doc(`${route.params.combinedId}`).update({
        "lastMessage": messageToSend.text,
         "lastMessagedate": new Date(),
        });
        await  firestore().collection(`users/${route.params.item[0].FireBase_userid}/friend`).doc(`${route.params.combinedId}`).update({
          "lastMessage": messageToSend.text,
          "lastMessagedate": new Date(),
        });

      setImagePath('');
      setIsAttachImage(false);
       setFileUrl('')
       setFilePath('')
      console.log(newMessage);
    } else if (isAttachFile) {
      console.log("heelo  else if",fileUrl);
      const newMessage = {
        _id: messages[0]._id + 1,
        text: messageToSend.text,
        user: {
           _id: route.params.myId,
         avatar: `${route.params.item[0].profileImg}`,
        },
        image: '',
        video: '',
        audio: '',
        sentBy: route.params.myId,
        sentTo: route.params.item[0].FireBase_userid,
        createdAt: new Date(),
        sent: true,
        file: {
          url: fileUrl
        }
      };

    setMessages(previousMessages => GiftedChat.append(previousMessages, newMessage))
      firestore().collection('chatsrooms')
      .doc(route.params.combinedId)
      .collection('messages')
      .add({ ...newMessage, createdAt: firestore.FieldValue.serverTimestamp() })
      setImagePath('');
      setIsAttachFile(false);
      setFilePath('')
       setFileUrl('')
      console.log(newMessage);
    } else {
      console.log("heelo  else",route.params.item[0]);
      const newMessage = {
        _id: messages[0]._id + 1,
        text: messageToSend.text,
        user: {
           _id: route.params.myId,
         avatar: `${route.params.item[0].profileImg}`,
        },
        image: '',
        video: '',
        audio: '',
        sentBy: route.params.myId,
        sentTo: route.params.item[0].FireBase_userid,
        createdAt: new Date(),
        sent: true,
        file: {
          url: ''
        }
      };

    setMessages(previousMessages => GiftedChat.append(previousMessages, newMessage))
     
    firestore().collection('chatsrooms')
      .doc(route.params.combinedId)
      .collection('messages')
      .add({ ...newMessage, createdAt: firestore.FieldValue.serverTimestamp() })
       setFileUrl('')
    }
    await firestore().collection(`users/${route.params.myId}/friend`).doc(`${route.params.combinedId}`).update({
        "lastMessage": messageToSend.text,
         "lastMessagedate": new Date(),
        });
      await  firestore().collection(`users/${route.params.item[0].FireBase_userid}/friend`).doc(`${route.params.combinedId}`).update({
          "lastMessage": messageToSend.text,
          "lastMessagedate": new Date(),
        });

  }, [filePath, imagePath, isAttachFile, isAttachImage,fileUrl])

  const HeaderChat = useCallback(() => {
    return (
      <View style={{
        height: responsiveHeight(8),
        flexDirection: 'row',
        alignItems: 'center'
      }}>

        <IconBtn icon={'arrowleft'} size={responsiveFontSize(3.5)}
          onPress={() => navigation.goBack()}
        />


        <Avatar
          source={{ uri: `${route.params.item[0].profileImg}`}}
          rounded
          iconStyle={{ borderColor: config.defaultFontColor }}
          size="medium"
          containerStyle={{
            marginLeft:15
          }}
        />
        <View
          style={{ flex: 1, marginLeft: responsiveWidth(2.5) }}
        >
          <Text
            numberOfLines={1}
            style={{
              color: config.defaultFontColor,
              fontSize: responsiveFontSize(2.4),
              fontWeight: 'bold',
              textTransform: 'capitalize'
            }}
          >
            {route.params.item[0].fullname}
          </Text>

          <Text
            style={{ color: config.defaultFontColor, fontSize: responsiveFontSize(1.3), fontWeight: 'bold' }}
          >
            {lastSeen}
          </Text>
        </View>
        <ZegoSendCallInvitationButton 
               invitees={[{userID:route.params.item[0].FireBase_userid, userName:route.params.item[0].fullname}]} 
               isVideoCall={false}
               resourceId={'zego_data'}
             />
        <View style={{marginLeft:10}}/>
         <ZegoSendCallInvitationButton 
               invitees={[{userID:route.params.item[0].FireBase_userid, userName:route.params.item[0].fullname}]} 
               isVideoCall={true}
               resourceId={'zego_video_call'}
             />
      </View>
    );
  }, []);

  function OpneBottomSheet() {

    refRBSheet.current.open()
  }

  function UserPrefence() {

    return (
      <View style={{ flex: 1, width: '100%', padding: 20 }}>
        <TouchableOpacity
          style={{ width: '100%', height: 40, flexDirection: 'row' }}
          onPress={() =>  setOpenCamera(!openCamera)}
        >
          <Entypo name="camera" size={20} color={COLORS.lightBlue} />
          <Text style={styles.bottomSliderFont}>Camera</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{ width: '100%', height: 40, flexDirection: 'row' }}
          onPress={() => Gallery()}
        >
          <Entypo name="image" size={20} color={COLORS.green2} />
          <Text style={styles.bottomSliderFont}>Gallery</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{ width: '100%', height: 40, flexDirection: 'row' }}
          onPress={() => DocumentPickerData()}
        >
          <Entypo name="attachment" size={20} color={COLORS.navyBlue} />
          <Text style={styles.bottomSliderFont}>File</Text>
        </TouchableOpacity>
      </View>
    )


  }


  async function removePath(type){
    if(type=="image"){
        try{
      console.log(fileUrl,type)      
      setIsLoading(true)     
      const result = await postData('removeImage', {fileUrl:fileUrl})
       console.log(result)
       setIsLoading(false)  
        setImagePath('')
        }catch(error){
          setIsLoading(false)
          console.log(error.message)
        }
  }else{
    setFilePath('')
  }
  }

  const renderChatFooter = useCallback(() => {
    if (imagePath) {
      return (
        <View style={styles.chatFooter}>
          <Image source={{uri: imagePath}} style={{height: 75, width: 75,marginTop:6,borderRadius:10}} />
          <TouchableOpacity
            onPress={() => removePath('image')}
            style={styles.buttonFooterChatImg}
          >
            <Text style={styles.textFooterChat}>X</Text>
          </TouchableOpacity>
          <Loader visible={isloading} />
        </View>
      );
    }
    if (filePath) {
      return (
        <View style={styles.chatFooter}>
          <InChatFileTransfer
            filePath={filePath}
            type="send"
          />
          <TouchableOpacity
            onPress={() => removePath('pdf')}
            style={styles.buttonFooterChat}
          >
            <Text style={styles.textFooterChat}>X</Text>
          </TouchableOpacity>
           <Loader visible={isloading} />
        </View>
      );
    }
    return null;
  }, [filePath, imagePath]);

  

  const renderBubble = (props) => {
    const {currentMessage} = props;
   
    if (currentMessage.file && currentMessage.file.url) {
      return (
        <TouchableOpacity
        style={{
          ...styles.fileContainer,
          backgroundColor: props.currentMessage.user._id === route.params.myId ? COLORS.green2 : 'green',
          borderBottomLeftRadius: props.currentMessage.user._id === route.params.myId ? 15 : 5,
          borderBottomRightRadius: props.currentMessage.user._id === route.params.myId ? 5 : 15,
        }}
        onPress={() => ShowUploadDocument(currentMessage.file.url)}
        >
          <InChatFileTransfer
            style={{marginTop: -10}}
            type="show"
            filePath={currentMessage.file.url}
          />
          <InChatViewFile
              visible={fileVisible}
              onClose={() => setFileVisible(false)}
              filePath={viewFile}
            />
          <View style={{flexDirection: 'column'}}>
            <ParsedText style={{
                  ...styles.fileText,
                  color: currentMessage.user._id === route.params.myId  ? 'white' : 'black',
                }} >
              {currentMessage.text}
            </ParsedText>
            <View style={{flexDirection:'row'}}>
            <ParsedText style={{
                  ...styles.filetime,
                  color: currentMessage.user._id === route.params.myId  ? 'white' : 'black',
                }} >
              {moment(currentMessage.createdAt).format('hh:mm A')}
            </ParsedText>
            <Text style={{marginRight:10}}>✓</Text>
            </View>
          </View>
        </TouchableOpacity>
      );
    }
    return (
      <Bubble
        {...props}
        wrapperStyle={{
          right: {
            backgroundColor: COLORS.green2,
            marginBottom: responsiveHeight(1),
          },
          left: {
            backgroundColor: '#FEB615',
            marginBottom: responsiveHeight(1),
          },

        }}
        textStyle={{
          left: {
            color: COLORS.white,
            fontWeight: '600',
          },
          right: {
            color: COLORS.white,
            fontWeight: '600',
          },
        }}
        timeTextStyle={{
          left: {
            color: COLORS.white,
            fontWeight: '600',
          },
          right: {
            color: COLORS.white,
            fontWeight: '600',
          },
        }}
      />
    );
  };
const renderComposer=(props)=>{
    return <Composer {...props} textInputProps={{ defaultValue: 'test' }} />;
}

const renderMessageVideo = (props) => {
  console.log(currentMessage)
  const { currentMessage } = props;
  return (
    <View style={{ padding: 20 }}>
     <TouchableOpacity onPress={()=> setModelVideo(!modelVideo)}>
      <ImageBackground
          source={{uri: currentMessage.thumbnail}}
          style={{height: responsiveWidth(25), 
            width: responsiveWidth(25)
            ,borderRadius:10, opacity: 0.5,alignSelf: 'stretch',justifyContent:'center'}}
          resizeMode="cover" 
        >
          <View style={{alignSelf:'center',justifyContent:'center',alignItems:'center',width:responsiveFontSize(4.5),height:responsiveFontSize(4.5),backgroundColor:COLORS.white,borderRadius:responsiveFontSize(4)}}>
          <AntDesign name="play" style={{alignSelf:'center'}} size={responsiveFontSize(4)} />
          </View>
        </ImageBackground>
      </TouchableOpacity>  
      <Modal isVisible={modelVideo}>
      <View style={{flexGrow:1,justifyContent:'center',alignItems:'center'}}>
    
    <View style={{backgroundColor:COLORS.white,width:responsiveWidth(95),height:responsiveHeight(70),borderRadius:responsiveFontSize(1)}}>
    <TouchableOpacity onPress={()=> setModelVideo(!modelVideo)} style={{padding:responsiveFontSize(0.6)}}>
    <Entypo name='circle-with-cross' color={COLORS.black} size={responsiveFontSize(3.7)} />
   </TouchableOpacity> 
     <View style={{width:responsiveWidth(95),height:responsiveHeight(63)}}>
       <Video
        paused={modelVideo}
        source={{uri:`${currentMessage.video}`}}
         
        style={StyleSheet.absoluteFill}

         onLoadStart={() =>{ console.log('...I am onLoadStart...') 
         setIsLoading(true)}}
         onLoad={() =>{ 
          console.log('...I am onLoad...')
               setIsLoading(false);
         }} 
        mute={true}
        controls={true}
        repeat={true}  
        />
      </View>  
       
     </View>
   </View> 
      </Modal>
    </View>
  );
};
const renderMessageAudio =(props)=>{
  const { currentMessage } = props;
 
 async function soundPlay(url,playBackStat){
    try {
      if(playBackStat){
      setPlayBackState(!playBackState)
      console.log(url)
      SoundPlayer.playUrl(`${url}`)
      const info = await SoundPlayer.getInfo() // Also, you need to await this because it is async
      console.log('getInfo',info)
    }
    else{
      SoundPlayer.pause()
      setPlayBackState(!playBackState)
      }
  } catch (e) {
      console.log(`cannot play the sound file`, e)
  }
  }
  return (
    // <View style={{ padding: 20 }}>
    //    <TouchableOpacity onPress={()=>soundPlay(currentMessage.audio)}>
    //    <Text>Click Me</Text>
    //    </TouchableOpacity>
    // </View>
    <View style={styles.musicControlsContainer}>
    <TouchableOpacity onPress={() => soundPlay(currentMessage.audio,playBackState)}>
      <Ionicons
        name={playBackState?"play-circle":'pause-circle'}
        size={responsiveFontSize(8)}
        color="#FFD369"
      />
    </TouchableOpacity>
   
  </View>
  );
}
if(openCamera){
  return  <MCamera setOpenCamera={setOpenCamera}  userdata={route.params}/>;
}

  return (
    <Wrapper>
      <HeaderChat />
      <GiftedChat
        alwaysShowSend
        messagesContainerStyle={{ backgroundColor: config.backgroundColor}}
        renderInputToolbar={(props) => {
          return (<InputToolbar {...props}
            containerStyle={{
              borderWidth: 1,
              backgroundColor: config.backgroundColorSearch,
              marginBottom: responsiveHeight(0.5),
              borderTopWidth: 1,
              borderTopColor: '#000',
              borderColor: '#000',
              borderRadius: responsiveWidth(4),
            }}
            textInputStyle={{ color: config.defaultFontColor }}
          />
          )
        }}
       renderComposer={renderComposer}
        renderSend={props => {
          return (
            <View
              style={{ flexDirection: 'row', alignItems: 'center', height: 50 }}>
              <TouchableOpacity
                style={{ marginRight: responsiveWidth(2.7) }}
                onPress={() => OpneBottomSheet()}
              >
                <Entypo  name="attachment" size={responsiveFontSize(3.4)} color={config.defaultFontColor} />
              </TouchableOpacity>
              
              <TouchableOpacity
                style={{ marginRight: responsiveWidth(2.7)  }}
                onPress={() => setIsVisible(!isVisible)}
              >
                <FontAwesome  name="microphone" size={responsiveFontSize(3.4)} color={config.defaultFontColor} />
              </TouchableOpacity>

              <Send {...props} containerStyle={{ justifyContent: 'center' }}>
                <FontAwesome style={{ marginRight: responsiveWidth(2.7) }} name="send" size={responsiveFontSize(3.4)} color={config.defaultFontColor} />
              </Send>

             
            </View>
          );
        }}
        renderMessageVideo={renderMessageVideo}
        renderMessageAudio={renderMessageAudio}
        messages={messages}
        onSend={messages => onSend(messages)}
        user={{
          _id: route.params.myId,
          avatar:`${route.params.item[0].profileImg}`,
        }}
        renderBubble={renderBubble}
        renderChatFooter={renderChatFooter}
      />

      <View>
        <View>
          <RBSheet
            height={responsiveHeight(26)}
            animationType='slide'
            ref={refRBSheet}
            closeOnDragDown={true}
            closeOnPressMask={false}
            customStyles={{
              wrapper: {
                backgroundColor: COLORS.transprant
              },
              draggableIcon: {
                backgroundColor: COLORS.black
              },
              container: {
                backgroundColor: COLORS.light,
                borderRadius: responsiveWidth(2),
                borderColor: COLORS.dark,
                borderWidth: responsiveWidth(0.5)
              }
            }}
          >
            <UserPrefence />
          </RBSheet>
        </View>
      </View>
      <Loader visible={isloading} />
     <SendAudio isVisible={isVisible}  CloseAudionModel={CloseAudionModel} data={route.params} />
      
    </Wrapper> 
  );
};

// define your styles
const styles = StyleSheet.create({
  maincontainer: {
    flex: 1,
    width: '100%',
    backgroundColor: config.backgroundColor,
  },
  header: {
    marginBottom: 10
  },
  bottomSliderFont: {
    marginLeft: 15,
    color: '#000',
    fontSize: 16,
    fontWeight: '800'
  },
  chatFooter:{
    backgroundColor:COLORS.appLogoGray,
    borderColor:COLORS.appLogoGray,
    borderWidth:2,
    height:responsiveHeight(12),
    borderRadius:10,
  },
  buttonFooterChatImg:
  {position:'absolute',
  backgroundColor:COLORS.green2,
  borderRadius:12.5,
  left:60,width:25,
  height:25,
  justifyContent:'center',
  alignItems:'center'},
  buttonFooterChat:
  {position:'absolute',
  backgroundColor:COLORS.green2,
  borderRadius:12.5,
  left:responsiveWidth(67),width:25,
  height:25,
  justifyContent:'center',
  alignItems:'center'},
  fileContainer:{
    borderRadius: 15,
    marginBottom:10,
  },
  fileText:{
        fontSize: 16,
        lineHeight: 20,
        marginTop: 5,
        marginBottom: 5,
        marginLeft: 10,
        marginRight: 10,
        fontWeight: '900',
  },
  filetime:{
    fontSize: 10,
    backgroundColor: 'transparent',
    textAlign: 'right',
    lineHeight: 20,
    marginTop: 5,
    marginBottom: 5,
    marginLeft: 10,
    marginRight: 10,
    fontWeight: '900',
},
musicControlsContainer: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: responsiveWidth(20),
},

});

//make this component available to the app
export default ChatWithUser;
