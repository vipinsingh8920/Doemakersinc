import {
  StyleSheet, Text,
  Pressable, FlatList, View, Image,
  TouchableOpacity, NativeEventEmitter,
  NativeModules
} from 'react-native'
import React, { useState, useRef, useEffect, useCallback } from 'react'
import { Camera, useCameraDevice } from 'react-native-vision-camera';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import COLORS from '../../../components/Color';
import CircularProgress from 'react-native-circular-progress-indicator';
import { PermissionsAndroid, Platform } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import config from '../../../config';
import Modal from "react-native-modal";
import { CameraRoll } from "@react-native-camera-roll/camera-roll";
import Video from 'react-native-video';
import useAuth from '../../../store/useAuth';
import { Header, Left, IconBtn, HeaderTitle, Btn } from '../../../components/utils';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons'
import { isValidVideo, showEditor } from 'react-native-video-trim';
import PhotoEditor from '@baronha/react-native-photo-editor';
import ImagePicker from 'react-native-image-crop-picker';
import PostUploadComponent from './PostUploadComponent';
import { createThumbnail } from "react-native-create-thumbnail";
const formatNumber = number => `0${number}`.slice(-2);
const getRemaining = (time) => {
  const mins = Math.floor(time / 60);
  const secs = time - mins * 60;
  return { mins: formatNumber(mins), secs: formatNumber(secs) };
}
const VideoRecordScreen = () => {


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

  const [hasNextPage, setHasNextPage] = useState(false);
  const [nextCursor, setNextCursor] = useState();


  const [postResult, setPostResult] = useState('');
  const [postType, setPostType] = useState('')
  const [videoThumbnail, setVideoThumbnail] = useState('')
  const [postUploadData, setPostUploadData] = useState(false)
  const [typeUpload, setTypeUpload] = useState('')

  const AllcameraPermission = useCallback(async () => {
    if (Platform.OS === "android") {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Cool Photo App Camera Permission',
            message:
              'Cool Photo App needs access to your camera ' +
              'so you can take awesome pictures.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('You can use the camera');
        } else {
          console.log('Camera permission denied');
        }
      } catch (err) {
        console.warn(err);
      }

      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          {
            title: 'Permissions for record',
            message: 'Give permission to your device to record audio',
            buttonPositive: 'ok',
          },
          PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
          {
            title: 'Permissions for gallery image',
            message: 'Give permission to your device to gallery image',
            buttonPositive: 'ok',
          },
          PermissionsAndroid.PERMISSIONS.READ_MEDIA_VIDEO,
          {
            title: 'Permissions for gallery video',
            message: 'Give permission to your device to gallery video',
            buttonPositive: 'ok',
          },
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
          {
            title: 'Permissions for gallery video',
            message: 'Give permission to your device to gallery video',
            buttonPositive: 'ok',
          },
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('permission granted');
        } else {
          console.log('permission denied');
          return;
        }
      } catch (err) {
        console.warn(err);
        return;
      }

    } else {
      console.log('hi');
      await Camera.requestCameraPermission();
      await Camera.requestMicrophonePermission();
      const cameraPermission = await Camera.getCameraPermissionStatus();
      const microphonePermission = await Camera.getMicrophonePermissionStatus();
      console.log(cameraPermission, microphonePermission)
    }
  }, []);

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
      setTypeUpload('post')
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
    setPostModel(false)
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

  const getAllPhoto = async () => {

    CameraRoll.getPhotos({
      first: 20,
      after: nextCursor,
      assetType: 'All',
    })
      .then(r => {
        setGallery((prev) => [...(prev ?? []), ...r.edges]);
        setHasNextPage(r.page_info.has_next_page);
        setNextCursor(r.page_info.end_cursor);
      })
      .catch((err) => {
        //Error Loading Images
      });
  };

  const onEndReached = () => {
    if (hasNextPage) {
      getAllPhoto()
    }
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
      setTypeUpload('post')

    } catch (error) {
      console.log(error.message)
    }

  }

  function VideoTrim(video) {
    console.log('object', video)
    try {
      isValidVideo(video.path || '').then((res) =>
        console.log(res)
      );

      showEditor(video.path || '', {
        maxDuration: 90,
      });

    } catch (error) {
      console.log(error.message)
    }
  }

  async function videoRecordStart() {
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
      setPostModel(false)
    } catch (error) {
      console.warn(error.message)
    }
  }

  const videoButton = (type) => {
    console.log("video", type)
    if (type) {
      videoRecordStart()
    } else {
      if (longPressButton) {
        videoRecordStop()
      }
    }
    setRemainingSecs(0)
    setShowVideoButton(type)
    setIsActive(type)
    console.log(type);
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
          //console.log('onFinishTrimming', event);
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


  const [postModel, setPostModel] = useState(false);

  const GalleryRender = ({ item, index }) => {
    return (
      <View key={`gallery${index}`} style={{ margin: 2 }}>
        <TouchableOpacity
          onPress={() => GetPostFromGallery(item)}
          style={{
            width: responsiveWidth(32),
            height: responsiveHeight(18),
          }}>
          <Image
            style={{
              width: responsiveWidth(32),
              height: responsiveHeight(18),
            }}
            source={{ uri: `${item.node.image.uri}` }}
          />
        </TouchableOpacity>
      </View>);
  }

  if (postUploadData) {
    return (<PostUploadComponent typeUpload={typeUpload} postResult={postResult} postType={postType} videoThumbnail={videoThumbnail} setPostUploadData={setPostUploadData} />)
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

      <View style={styles.headerArea}>
        <View>
          <TouchableOpacity
            onPress={() => navigation.navigate('HomeScreen')}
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
          delayLongPress={1000}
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

      {/* Gallery */}
      <Modal
        style={{
          width: '100%', marginLeft: 0, marginBottom: 0
        }}
        isVisible={postModel}
        onRequestClose={() => {
          setPostModel(!postModel)
        }}
      >
        <View style={styles.modelBody}>
          <View style={styles.modelSubBody}>
            <View style={{ width: '100%', marginLeft: responsiveWidth(4), marginTop: responsiveHeight(4) }}>
              <Header>
                <Left>
                  <IconBtn icon={'arrowleft'} size={responsiveFontSize(3.5)}
                    onPress={() => setPostModel(!postModel)}
                  />
                  <HeaderTitle>Gallery</HeaderTitle>
                </Left>
              </Header>
              <FlatList
                data={gallery}
                renderItem={GalleryRender}
                numColumns={3}
                onEndReached={onEndReached}
              // keyExtractor={item => item.id}
              />
            </View>
          </View>

        </View>
      </Modal>
      {/* Gallery */}


    </View>
  )
}

export default VideoRecordScreen

const styles = StyleSheet.create({
  modelBody: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    left: 0,
  },
  modelSubBody: {
    width: '100%',
    height: responsiveHeight(100),
    backgroundColor: config.backgroundColor
  },
  headerArea: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: responsiveHeight(1),
    marginHorizontal: responsiveWidth(2),
    ...Platform.select({
      ios: {
        marginTop: responsiveHeight(8)
      }
    }),
  },
})

const stickers = [
  "https://cdn-icons-png.flaticon.com/512/5272/5272912.png",
  "https://cdn-icons-png.flaticon.com/512/5272/5272913.png",
  "https://cdn-icons-png.flaticon.com/512/5272/5272916.png",
  "https://cdn-icons-png.flaticon.com/512/5272/5272918.png",
  "https://cdn-icons-png.flaticon.com/512/5272/5272920.png",
  "https://cdn-icons-png.flaticon.com/512/5272/5272923.png",
  "https://cdn-icons-png.flaticon.com/512/5272/5272925.png",
  "https://cdn-icons-png.flaticon.com/512/5272/5272926.png",
  "https://cdn-icons-png.flaticon.com/512/5272/5272929.png",
  "https://cdn-icons-png.flaticon.com/512/5272/5272931.png",
  "https://cdn-icons-png.flaticon.com/512/5272/5272932.png",
  "https://cdn-icons-png.flaticon.com/512/5272/5272934.png",
  "https://cdn-icons-png.flaticon.com/512/5272/5272936.png",
  "https://cdn-icons-png.flaticon.com/512/5272/5272939.png",
  "https://cdn-icons-png.flaticon.com/512/5272/5272940.png",
  "https://cdn-icons-png.flaticon.com/512/5272/5272942.png",
  "https://cdn-icons-png.flaticon.com/512/5272/5272944.png",
  "https://cdn-icons-png.flaticon.com/512/5272/5272948.png",
  "https://cdn-icons-png.flaticon.com/512/5272/5272950.png"
];