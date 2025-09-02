import {
  StyleSheet, Text,
  Pressable, FlatList, View, Image,
  TouchableOpacity, NativeEventEmitter,
  NativeModules, Platform
} from 'react-native'
import React, { useState, useRef, useEffect } from 'react'
import { Camera, useCameraDevice } from 'react-native-vision-camera';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import COLORS from '../../../components/Color';
import CircularProgress from 'react-native-circular-progress-indicator';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import config from '../../../config';
import stickers from './stickers.json';
import useAuth from '../../../store/useAuth';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons'
import { isValidVideo, showEditor } from 'react-native-video-trim';
import PhotoEditor from '@baronha/react-native-photo-editor';
import ImagePicker from 'react-native-image-crop-picker';
import PostUploadComponent from './PostUploadComponent';
import { createThumbnail } from "react-native-create-thumbnail";
import { AllcameraPermission } from '../../../utils/PermissionAllow';

const formatNumber = number => `0${number}`.slice(-2);
const getRemaining = (time) => {
  const mins = Math.floor(time / 60);
  const secs = time - mins * 60;
  return { mins: formatNumber(mins), secs: formatNumber(secs) };
}

const VideoRecordScreen = ({ route }) => {

  const { type } = route.params;


  const navigation = useNavigation()

  const user = useAuth((state) => state.user);
  const [showVideoButton, setShowVideoButton] = useState(false)
  const [gallery, setGallery] = useState([])
  const [cameraType, setCameraType] = useState('front');
  const device = useCameraDevice(`${cameraType}`);
  const [longPressButton, setLongPressButton] = useState(false)
  const [cropVideo, setCropVideo] = useState('')
  //timer
  const [remainingSecs, setRemainingSecs] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const { mins, secs } = getRemaining(remainingSecs);
  //timer
  const [flash, setFlash] = useState("off");
  const [timeStamp, setTimeStamp] = useState('1000');

  const camera = useRef(null);

  const [btnWidth, setBtnWidth] = useState(20)
  const [btnHeigth, setBtnHeigth] = useState(20)
  const [btnRadius, setBtnRadius] = useState(10)



  const [postResult, setPostResult] = useState('');
  const [postType, setPostType] = useState('')
  const [videoThumbnail, setVideoThumbnail] = useState('')
  const [postUploadData, setPostUploadData] = useState(false)
  const [typeUpload, setTypeUpload] = useState(type)



  const onImageEdit = async (photo) => {
    try {
      const path = await PhotoEditor.open({
        //path: remoteURL,
        path: photo,
        stickers,
      });
      setPostResult(path)
      setVideoThumbnail(path)
      setPostType('image')
      setPostUploadData(true)
      setTypeUpload(type)
      console.log('resultEdit', path);
    } catch (e) {
      console.log('e', e);
    }
  };


  const takePicture = async () => {
    setBtnWidth(24)
    setBtnHeigth(24)
    setBtnRadius(12)
    const photo = await camera.current.takePhoto({ flash });
    setBtnWidth(20)
    setBtnHeigth(20)
    setBtnRadius(10)
    onImageEdit(`file://${photo.path}`)
    console.log(photo);
  }

  async function GetPostFromGallery(item) {
    ImagePicker.openPicker({}).then(async (coverimg) => {
      console.log(coverimg.mime.split('/')[0]);
      if (coverimg.mime.split('/')[0] == 'image') {
        await onImageEdit(`file://${coverimg.path}`)
      } else if (coverimg.mime.split('/')[0] == 'video') {
        await VideoTrim(coverimg);
      }
      // console.log(coverimg.path)
    }).catch(err => {
      console.log(err);
    });

  }




  useEffect(() => {
    AllcameraPermission();
  }, []);


  async function createVideoThumbnail(path) {
    try {
      const response = await createThumbnail({
        url: `file://${path.outputPath}`,
        timeStamp: parseInt(timeStamp, 10),
      });
      console.log(response.path);
      setPostUploadData(true)
      setPostResult(`file://${path.outputPath}`)
      setVideoThumbnail(`file://${response.path}`)
      setPostType('video')
      setTypeUpload(type)

    } catch (error) {
      console.log(error.message)
    }
  }

  function VideoTrim(video) {
    console.log('object', video)
    try {
      // isValidVideo(video.path || '').then((res) =>
      //           console.log(res)
      //       );

      showEditor(video.path || '', {
        maxDuration: 90,
      });

    } catch (error) {
      console.log(error.message)
    }
  }

  async function videoRecordStart() {
    console.log('longpress check')
    try {
      setLongPressButton(true)
      camera.current.startRecording({
        flash,
        onRecordingFinished: (video) => VideoTrim(video),
        onRecordingError: (error) => console.error(error),
      })
    }
    catch (error) {
      console.warn(error.message)
    }
  }
  async function videoRecordStop() {
    try {
      await camera.current.stopRecording()
      setLongPressButton(false)
    } catch (error) {
      console.warn(error.message)
    }
  }

  const videoButton = (type) => {
    if (type) {
      videoRecordStart()
    } else {
      if (longPressButton) {
        videoRecordStop()
      }
    }
    setRemainingSecs(0)
    setShowVideoButton(type)
    setIsActive(!isActive)
  }

  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setRemainingSecs(remainingSecs => remainingSecs + 1);
      }, 1000);
      if (remainingSecs >= 90) {
        clearInterval(interval);
        setIsActive(!isActive);
      }
    }
    else if (!isActive && remainingSecs !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, remainingSecs]);


  useEffect(() => {
    const eventEmitter = new NativeEventEmitter(NativeModules.VideoTrim);
    const subscription = eventEmitter.addListener('VideoTrim', (event) => {
      switch (event.name) {
        case 'onShow': {
          console.log('onShowListener', event);
          break;
        }
        case 'onHide': {
          console.log('onHide', event);
          break;
        }
        case 'onStartTrimming': {
          console.log('onStartTrimming', event);
          break;
        }
        case 'onFinishTrimming': {
          createVideoThumbnail(event)
          console.log('onFinishTrimming', event);
          break;
        }
        case 'onCancelTrimming': {
          console.log('onCancelTrimming', event);
          break;
        }
        case 'onError': {
          console.log('onError', event);
          break;
        }
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);


  if (postUploadData) {
    return (<PostUploadComponent typeUpload={type} postResult={postResult} postType={postType} videoThumbnail={videoThumbnail} setPostUploadData={setPostUploadData} />)
  }


  return (
    <View style={{ flex: 1 }}>
      <Camera
        device={device}
        ref={camera}
        isActive={true}
        style={StyleSheet.absoluteFill}
        photo={true}
        video={true}
        audio={true}

      />
      <TouchableOpacity style={{
        position: 'absolute',
        right: responsiveWidth(5), top: responsiveHeight(18),
        borderRadius: responsiveFontSize(4),
        padding: responsiveFontSize(1.3),
        backgroundColor: COLORS.transprant,
      }} onPress={() =>
        setFlash((curvalue) => (curvalue == 'off' ? 'on' : 'off'))} >
        <Ionicons
          name={flash == 'off' ? "flash-off" : 'flash'}
          size={responsiveFontSize(4)} color={COLORS.white} />
      </TouchableOpacity>

      <TouchableOpacity style={{
        position: 'absolute',
        right: responsiveWidth(5), top: responsiveHeight(26),
        borderRadius: responsiveFontSize(4),
        padding: responsiveFontSize(1.3),
        backgroundColor: COLORS.transprant,
      }} onPress={() =>
        setCameraType((curvalue) => (curvalue == 'front' ? 'back' : 'front'))} >
        <Ionicons
          name={cameraType == 'front' ? "camera" : 'camera-reverse'}
          size={responsiveFontSize(4)} color={COLORS.white} />
      </TouchableOpacity>

      <TouchableOpacity style={{
        position: 'absolute',
        right: responsiveWidth(5), top: responsiveHeight(34),
        borderRadius: responsiveFontSize(4),
        padding: responsiveFontSize(1.3),
        backgroundColor: COLORS.transprant,
      }} onPress={() => GetPostFromGallery()} >
        <MaterialIcons
          name='photo'
          style={{
            fontSize: responsiveFontSize(4),
            color: config.defaultFontColor,
          }} />
      </TouchableOpacity>

      <View style={[styles.headerArea, {
        marginTop: responsiveHeight(1), marginHorizontal: responsiveWidth(2), ...Platform.select({
          ios: {
            marginTop: responsiveHeight(8)
          }
        })
      }]}>
        <View>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{
              padding: responsiveWidth(1), marginLeft: responsiveFontSize(1),
              backgroundColor: config.backgroundColorSearch,
              borderRadius: responsiveWidth(7)
            }}
          >
            <MaterialIcons
              name='close'
              style={{
                fontSize: responsiveFontSize(3.5),
                color: config.defaultFontColor,
              }} />
          </TouchableOpacity>
        </View>
        {showVideoButton &&
          <View style={{
            padding: responsiveWidth(2),
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: responsiveWidth(1),
            backgroundColor: COLORS.red
          }}>
            <Text style={{ color: COLORS.white, fontSize: responsiveFontSize(2.5), fontWeight: '800' }}>{`${mins}:${secs}`}</Text>
          </View>}
        <View>

        </View>
      </View>

      <View style={{
        position: 'absolute',
        bottom: responsiveHeight(3),
        justifyContent: 'center',
        alignItems: 'center',
        height: responsiveHeight(14),
        width: '100%', flexDirection: 'row', paddingHorizontal: responsiveWidth(7)
      }}>

        <Pressable
          onLongPress={() => videoButton(true)}
          onPress={() => takePicture()}
          onPressOut={() => videoButton(false)}
        // delayLongPress={1000}
        >
          {showVideoButton == false ?
            <View style={{
              width: responsiveWidth(btnWidth),
              height: responsiveWidth(btnHeigth),
              borderRadius: responsiveWidth(btnRadius),
              borderColor: COLORS.white,
              borderWidth: responsiveWidth(1),
              backgroundColor: COLORS.darkRed,
            }}>

            </View> : <View style={{ bottom: responsiveWidth(5) }}>
              <CircularProgress
                value={remainingSecs}
                maxValue={60}
                radius={responsiveWidth(17)}
                textColor={'#ECF0F1'}
                activeStrokeColor={'#F39C12'}
                inActiveStrokeColor={"#9B59B6"}
                inActiveStrokeOpacity={0.5}
                inActiveStrokeWidth={10}
                activeStrokeWidth={10}
                titleColor={"#ECF0F1"}
                titleStyle={{ fontWeight: 'bold' }}
              />
            </View>
          }
        </Pressable>


      </View>



    </View>
  )
}

export default VideoRecordScreen

const styles = StyleSheet.create({
  headerArea: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
})

