import { PermissionsAndroid,Platform } from 'react-native'
import { Camera} from 'react-native-vision-camera';

export const AllowPermission=async()=>{
    if (Platform.OS === 'android') {
        try {
          const grants = await PermissionsAndroid.requestMultiple([
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
            PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
            PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
            PermissionsAndroid.PERMISSIONS.CAMERA
          ]);
  
          console.log('write external stroage', grants);
  
          if (
            grants['android.permission.WRITE_EXTERNAL_STORAGE'] ===
              PermissionsAndroid.RESULTS.GRANTED &&
            grants['android.permission.READ_EXTERNAL_STORAGE'] ===
              PermissionsAndroid.RESULTS.GRANTED &&
            grants['android.permission.RECORD_AUDIO'] ===
              PermissionsAndroid.RESULTS.GRANTED
          ) {
            console.log('permissions granted');
          } else {
            console.log('All required permissions not granted');
  
            return;
          }
        } catch (err) {
          console.warn(err);
  
          return;
        }
      }
      else{
        await Camera.requestCameraPermission();
      }
}

export const AllcameraPermission = async() => {
  if(Platform.OS === "android"){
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
   
 }else{    
   await Camera.requestCameraPermission();
   await Camera.requestMicrophonePermission();
   const cameraPermission = await Camera.getCameraPermissionStatus();
   const microphonePermission = await Camera.getMicrophonePermissionStatus();
   console.log(cameraPermission,microphonePermission)
    }
 };