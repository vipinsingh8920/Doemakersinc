import { StyleSheet, Text,StatusBar, View,ActivityIndicator, TouchableOpacity } from 'react-native'
import React,{useState}from 'react'
import Video from 'react-native-video';
import Modal from "react-native-modal";
import COLORS from './Color';
import { responsiveWidth,responsiveHeight,responsiveFontSize } from 'react-native-responsive-dimensions';
import Entypo from 'react-native-vector-icons/Entypo'
import { Colors } from '../theme/Colors';
import { globalStyles } from '../theme/globalStyles';
const VideoPlay = ({navigation,route}) => {
    const {videoUrl} = route.params;
    const [videoPlay, setVideoPlay] = useState(false);
    const [modelVideo, setModelVideo]=useState(true);
    const [isLoading, setIsLoading]=useState(false);
    function backHome(){
        setVideoPlay(true)
        setModelVideo(false)
        navigation.navigate('ProfileScreen')
    }
  return (
    <>
        <StatusBar barStyle={'dark-content'} />
    <Modal isVisible={modelVideo}>
    <View style={{flexGrow:1,justifyContent:'center',alignItems:'center'}}>
    
      <View style={{backgroundColor:COLORS.white,width:responsiveWidth(95),height:responsiveHeight(70),borderRadius:responsiveFontSize(1)}}>
      <TouchableOpacity onPress={()=>backHome()} style={{padding:responsiveFontSize(0.6)}}>
      <Entypo name='circle-with-cross' color={COLORS.black} size={responsiveFontSize(3.7)} />
     </TouchableOpacity> 
       <View style={{width:responsiveWidth(95),height:responsiveHeight(63)}}>
         <Video
          paused={videoPlay}
          source={{uri:`${videoUrl}`}}
           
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
           {isLoading&&
          <View style={StyleSheet.absoluteFill}>
                <ActivityIndicator size={"large"} color={Colors.primary} />
               </View>}
        </View>  
         
       </View>
     </View> 
    
  </Modal>
  </>
  )
}

export default VideoPlay

const styles = StyleSheet.create({})