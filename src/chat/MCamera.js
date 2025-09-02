import { View, Text,StyleSheet, TouchableOpacity,NativeEventEmitter,
  NativeModules  } from 'react-native'
import React,{useState,useRef,useEffect} from 'react'
import { Camera, useCameraDevice} from 'react-native-vision-camera';
import CircularProgress from 'react-native-circular-progress-indicator';
import { responsiveFontSize, responsiveHeight, responsiveScreenFontSize, responsiveWidth } from 'react-native-responsive-dimensions';
import COLORS from '../components/Color';
import Icon from 'react-native-vector-icons/Ionicons';
import ImagePicker from 'react-native-image-crop-picker';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import PhotoEditor from '@baronha/react-native-photo-editor';
import { createThumbnail } from "react-native-create-thumbnail";
import { isValidVideo, showEditor } from 'react-native-video-trim';
import { useNavigation } from '@react-navigation/native';
import { DocumentUplod } from '../helpers/axios';
import firestore from '@react-native-firebase/firestore'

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

const MCamera = ({setOpenCamera,userdata}) => {
    const navigation = useNavigation();
    const [cameraType,setCameraType]=useState('front');
    const [flash,setFlash]=useState("off");
    const device =useCameraDevice(`${cameraType}`);
    const camera = useRef(null);
    const [dataType,setDataType]=useState('camera');
    const [postResult,setPostResult]=useState('');
    const [videoThumbnail,setVideoThumbnail]=useState('')
    const [timeStamp, setTimeStamp] = useState('1000');
    //timer
    const formatNumber = number => `0${number}`.slice(-2);
    const getRemaining = (time) => {
        const mins = Math.floor(time / 60);
        const secs = time - mins * 60;
        return { mins: formatNumber(mins), secs: formatNumber(secs) };
    }
    const [remainingSecs, setRemainingSecs] = useState(0);
    const [isActive, setIsActive] = useState(false);
    const { mins, secs } = getRemaining(remainingSecs);
    //timer
 
    useEffect(() => {
      
        let interval = null;
        if (isActive) {
          interval = setInterval(() => {
            setRemainingSecs(remainingSecs => remainingSecs + 1);
          }, 1000);
         if(remainingSecs>=60){
        clearInterval(interval);
        setIsActive(!isActive);
      }
        }
         else if (!isActive && remainingSecs !== 0) {
          clearInterval(interval);
        }
        return () => clearInterval(interval);
      }, [isActive, remainingSecs]);

      async function createVideoThumbnail(path){
        try{
         const response = await createThumbnail({
           url: `file://${path.outputPath}`,
           timeStamp: parseInt(timeStamp, 10),
         });

         const thumbnail =  await DocumentUplod(`file://${response.path}`,'image')
         const imgpath =  await DocumentUplod(`file://${path.outputPath}`,'video')
         const newMessage = {
          _id: `${Date.now()}${userdata.myId}`,
          text: '',
          user: {
             _id: userdata.myId,
           avatar: `${userdata.item.photoURL}`,
          },
          thumbnail:thumbnail.data,
          video: imgpath.data,
          sentBy: userdata.myId,
          sentTo: userdata.item.uid,
          createdAt: new Date(),
          sent: true,
          file: {
            url: ''
          }
        };
     await firestore().collection('chatsrooms')
        .doc(userdata.combinedId)
        .collection('messages')
        .add({ ...newMessage, createdAt: firestore.FieldValue.serverTimestamp() })
         console.log(response);
        console.log('resultEdit', path);
        setOpenCamera(false)
        }catch(error){
         console.log(error.message)
         setOpenCamera(false)
        }
     }
   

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

      const TakePhotoRecord=async()=>{
         const photo = await camera.current.takePhoto({flash});
       
         onImageEdit(`file://${photo.path}`)
       
         console.log(photo);

        console.log('ddddd');
        //setDataType(type)
      }
      const VideoRecord=async()=>{
        try{
           setRemainingSecs(0);
           setIsActive(true);
          camera.current.startRecording({
            flash,
             onRecordingFinished: (video) => VideoTrim(video),
             onRecordingError: (error) => console.error(error),
           })
           }
          catch(error){
            console.warn(error.message)
          }
      }
      async function videoRecordStop(){
        try{
        setIsActive(false); 
        await camera.current.stopRecording()
        }catch(error){
          console.warn(error.message)
        }
      }
     
      const onImageEdit = async (photo) => {
        try {
          const path = await PhotoEditor.open({
            path: photo,
            stickers,
          });
         const imgpath =  await DocumentUplod(path,'image')
          const newMessage = {
            _id: `${Date.now()}${userdata.myId}`,
            text: '',
            user: {
               _id: userdata.myId,
             avatar: `${userdata.item.photoURL}`,
            },
            image: imgpath.data,
            sentBy: userdata.myId,
            sentTo: userdata.item.uid,
            createdAt: new Date(),
            sent: true,
            file: {
              url: ''
            }
          };
        
       await firestore().collection('chatsrooms')
          .doc(userdata.combinedId)
          .collection('messages')
          .add({ ...newMessage, createdAt: firestore.FieldValue.serverTimestamp() })
           console.log(response);
          console.log('resultEdit', path);
          setOpenCamera(false)
        } catch (e) {
          console.log('e', e);
          setOpenCamera(false)
        }
      };

      async function GetPostFromGallery(item){
        ImagePicker.openPicker({}).then( async (coverimg) => {
          console.log(coverimg.mime.split('/')[0]);
          if(coverimg.mime.split('/')[0]=='image'){
           await onImageEdit(`file://${coverimg.path}`) 
          }else if(coverimg.mime.split('/')[0]=='video'){
          // await VideoTrim(coverimg);
          }
         // console.log(coverimg.path)
        }).catch(err => {
          console.log(err);
         });
       
      }
      function VideoTrim(video){
        try{
          isValidVideo(video.path || '').then((res) =>
                    console.log(res)
                );
                showEditor(video.path || '', {
                  maxDuration: 90,
                });
              }catch(error){
                console.log(error.message)
              }
        } 

  return (
    <View style={{flexGrow:1,backgroundColor:COLORS.black}}>
        <View style={{flex:3}}>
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
          position:'absolute',
          right:responsiveWidth(5),top:responsiveHeight(6.5),
          borderRadius:responsiveFontSize(4),
          padding:responsiveFontSize(1),
          backgroundColor:COLORS.transprant,
          }}  onPress={()=>
            setFlash((curvalue)=>(curvalue=='off'?'on':'off'))} >
          <Icon 
          name={flash=='off'?"flash-off":'flash'} 
          size={responsiveFontSize(4)} color={COLORS.white} />
        </TouchableOpacity>

        <TouchableOpacity style={{
          position:'absolute',
          left:responsiveWidth(5),top:responsiveHeight(6.5),
          borderRadius:responsiveFontSize(4),
          padding:responsiveFontSize(1),
          backgroundColor:COLORS.transprant,
          }}  onPress={()=>setOpenCamera(false)} >
          <AntDesign 
          name={'closecircle'} 
          size={responsiveFontSize(4)} color={COLORS.white} />
        </TouchableOpacity>
       </View>
       <View style={{flex:1,flexDirection:'column',marginTop:responsiveHeight(2)}}>
        <View style={{flexDirection:'row'}}>
        <View style={{width:responsiveWidth(50),
      alignItems:'center',
      justifyContent:'center',
      height:responsiveHeight(3)}}> 
        <TouchableOpacity onPress={()=>setDataType('camera')}>
         <Text style={[{ fontSize:responsiveFontSize(1.8),
        fontWeight:'500',},{color:dataType=='camera'?COLORS.white:COLORS.darkGray}]}>Photo</Text>
        </TouchableOpacity>
        </View>  
        <View style={{width:responsiveWidth(50),
      alignItems:'center',
      justifyContent:'center',
      height:responsiveHeight(3)}}>
        <TouchableOpacity onPress={()=>setDataType('video')}>
         <Text style={[{ fontSize:responsiveFontSize(1.8),
        fontWeight:'500'},{color:dataType=='video'?COLORS.white:COLORS.darkGray}]}>Video</Text>
        </TouchableOpacity>
        </View>
        </View>
     <View style={{flexDirection:'row',paddingHorizontal:responsiveScreenFontSize(3),justifyContent:'space-between',alignItems:'center'}}>
      
      <TouchableOpacity onPress={()=>GetPostFromGallery()} >
         <MaterialIcons
                    name='photo'
                    style={{
                      fontSize: responsiveFontSize(4),
                      color:COLORS.white,
                    }}/> 
      </TouchableOpacity>

      {dataType=='camera'?
      <TouchableOpacity onPress={()=>TakePhotoRecord()}>
      <Icon name="radio-button-on" size={responsiveFontSize(11)} color="white" />
      </TouchableOpacity>
     :
     isActive?   
     <TouchableOpacity onPress={()=>videoRecordStop()}>               
       <CircularProgress
        value={remainingSecs}
        maxValue={60}
        radius={responsiveWidth(10)}
        textColor={'#ECF0F1'}
        activeStrokeColor={'#F39C12'}
        inActiveStrokeColor={"#9B59B6"}
        inActiveStrokeOpacity={0.5}
        inActiveStrokeWidth={10}
        activeStrokeWidth={10}
        titleColor={"#ECF0F1"}
        titleStyle={{fontWeight:'bold'}}
       /></TouchableOpacity>:<TouchableOpacity onPress={()=>VideoRecord()}>
        <Icon name="radio-button-on" size={responsiveFontSize(11)} color="red" />  
        </TouchableOpacity>
       }
        <TouchableOpacity onPress={()=>setCameraType((curvalue)=>(curvalue=='front'?'back':'front'))}>
         <Icon name="camera-reverse" size={responsiveFontSize(4)} color={cameraType=='front'?COLORS.white:COLORS.darkGray} />
         </TouchableOpacity>
     </View>
    
       </View>
    </View>
  )
}

export default MCamera
