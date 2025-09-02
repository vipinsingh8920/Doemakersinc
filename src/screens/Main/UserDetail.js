import React,{useRef, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,Platform,
  SafeAreaView
} from 'react-native';
import {Avatar} from 'react-native-elements';
import { Wrapper, P, Btn } from '../../components/utils';
import config from '../../config';
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import RBSheet from "react-native-raw-bottom-sheet";
import Entypo from 'react-native-vector-icons/Entypo';
import COLORS from '../../components/Color';
import ImagePicker from 'react-native-image-crop-picker';
import { detailUpdate,UserDetailAfterLogin } from '../../utils/FirestoreFunction';
import useAuth from '../../store/useAuth';
import Loader from '../../components/Loader';
import { showMessage } from "react-native-flash-message";
import { DocumentUplod, LoginUser } from '../../helpers/axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { responsiveFontSize,responsiveHeight,responsiveWidth } from 'react-native-responsive-dimensions';
import { useNavigation } from '@react-navigation/native';


const UserDetail = ({setUpdateUserDetail}) => {

  const navigation = useNavigation()

  const userData = useAuth((state)=>state.user);
  const setUser = useAuth(state => state.setUser);
  const[fullName,setFullName]=useState(userData.fullname)
  const[email,setEmail]=useState(userData.emailId)
  const[mobileNo,setMobileNo]=useState(userData.mobileNo)
  const[bio,setSetBio]=useState(userData.bio)
  const[profileImg,setProfileImg]=useState(userData.profileImg);
  const[isloading,setIsLoading]=useState(false)

  async function profileUpdateReview(mobile,message){
    let loginData = {
      mobile:mobile,
     };
    try{
      const result = await LoginUser('get-otp-user_detail', loginData)
      const firebaseUser = await UserDetailAfterLogin(mobileNo);
      setUser({
        id:firebaseUser[0],
        ...result,...firebaseUser[1]
        });
        await AsyncStorage.setItem(
          'user',
          JSON.stringify({
            id:firebaseUser[0],
            ...result,...firebaseUser[1]
          }),
        );
      
        showMessage({
          type: 'success',
          icon: 'success',
          message: `${message}`
        })
        setUpdateUserDetail(false)
      }
      catch(error){
      showMessage({
        type: 'danger',
        icon: 'danger',
        message: `ERROR: ${error}`
      })
      }
  }

  const Gallery = () => {
    ImagePicker.openPicker({
      width: 600,
      height: 600,
      cropping: true
    }).then( async (coverimg) => {
      refRBSheet.current.close()
      setProfileImg(coverimg.path)
     const imgpath =  await DocumentUplod(coverimg.path)
     setIsLoading(true);
     await detailUpdate({'profileImg':imgpath.data},userData.id,mobileNo);
     await profileUpdateReview(userData.mobileNo,'You have been registered successfully.')
     setIsLoading(false);
    }).catch(err => {
      console.log(err);
     });
  }

  const OpenCamera=()=>{
    setIsLoading(true);
    //setImageOpen(false);
    ImagePicker.openCamera({
      width: 600,
      height: 600,
      cropping: true
    }).then(async (image) => {
      setProfileImg(image.path)
      refRBSheet.current.close()
      const imgpath =  await DocumentUplod(image.path)
      await detailUpdate({'profileImg':imgpath.data},userData.id,mobileNo);
      await profileUpdateReview(userData.mobileNo,'You have been registered successfully.')
 
    }).catch(err => {
      console.log(err);
     });
  }

  const refRBSheet = useRef();
  function OpneBottomSheet() {
    
    refRBSheet.current.open()
}

  function UserPrefence() {

    return (
        <TouchableOpacity onPress={()=> refRBSheet.current.close()} style={{flex:1,width:'100%',padding:20}}>
         <TouchableOpacity
         style={{width:'100%',height:40,flexDirection:'row'}}
         onPress={()=>OpenCamera()}
         >
          <Entypo name="camera"  size={20} color={COLORS.green}  /> 
          <Text style={styles.bottomSliderFont}>Camera</Text>
         </TouchableOpacity>
         <TouchableOpacity
         style={{width:'100%',height:40,flexDirection:'row'}}
         onPress={()=>Gallery()}
         >
          <Entypo name="image" size={20} color={COLORS.bag1Bg}/> 
          <Text style={styles.bottomSliderFont}>Gallery</Text>
         </TouchableOpacity>
        
        </TouchableOpacity>
    )


}

async function UpdateProfile(){
   if(fullName.trim()==''){
    showMessage({
      type: 'danger',
      icon: 'danger',
      message: `ERROR: Enter full name.`
    })
    return false
    }
   else if(email.trim()==''){
    showMessage({
      type: 'danger',
      icon: 'danger',
      message: `ERROR: Enter email.`
    })
    return false
    }
    else{
  try{
  setIsLoading(true);
 await detailUpdate({
  'bio':bio,
  'emailId':email,
  'fullname':fullName.toLowerCase(),
  },userData.id,mobileNo);
  await profileUpdateReview(mobileNo,'Profile has been updated successfully.')
  setIsLoading(false);
  }
 catch(error){
  setIsLoading(false);
  showMessage({
    type: 'danger',
    icon: 'danger',
    message: `ERROR: ${error}`
  })
  }
}

}

  return (
  
     <SafeAreaView style={{marginHorizontal:20}}>
      <View style={{alignItems: 'center'}}>
      <Avatar
             source = {{uri: `${profileImg}`}} 
             rounded
             size={responsiveFontSize(12)}
             
          />
        <TouchableOpacity style={{
          position:'absolute',
          backgroundColor:config.defaultFontColor,
          width:responsiveWidth(10),
          height:responsiveWidth(10),
          justifyContent:'center',alignItems:'center',
          borderRadius:responsiveWidth(5),bottom:0,left:responsiveWidth(52.5)}} onPress={()=>OpneBottomSheet()} >
          <MaterialCommunityIcons color={config.backgroundColor} name="lead-pencil" size={responsiveFontSize(3)} />
        </TouchableOpacity>
      </View>
      <ScrollView  style={{marginTop:responsiveHeight(4)}} showsVerticalScrollIndicator={false}
  showsHorizontalScrollIndicator={false}>
   
        <View>
        <View style={{flexDirection:'row'}}>
          <P>
            Full Name
          </P>
          <P style={{color:COLORS.red}}>
            *
          </P>
          </View> 
          <TextInput
            placeholder="Full Name"
            defaultValue={fullName}
            onChangeText={(fullName)=>setFullName(fullName)}
            placeholderTextColor={config.defaultFontColor}
            style={styles.textBox}
          />
        </View>
        <View style={{marginTop:  responsiveHeight(1.5)}}>
        <View style={{flexDirection:'row'}}>
         <P>
            Email-Id
          </P>
          <P style={{color:COLORS.red}}>
            *
          </P>
          </View> 
          <TextInput
            placeholder="Email-Id"
            defaultValue={email}
            keyboardType='email-address'
            autoCapitalize='none'
            onChangeText={(email)=>setEmail(email)}
            placeholderTextColor={config.defaultFontColor}
            style={styles.textBox}
          />
        </View>
        <View style={{marginTop:  responsiveHeight(1.5)}}>
         <View style={{flexDirection:'row'}}>
          <P>
            Mobile No. 
          </P>
          <P style={{color:COLORS.red}}>
            *
          </P>
          </View> 
          <TextInput
            placeholder="Mobile No."
            defaultValue={mobileNo}
            keyboardType='phone-pad'
            editable={false}
            placeholderTextColor={config.defaultFontColor}
            style={styles.textBox}
          />
        </View>
        <View style={{marginTop:  responsiveHeight(1.5)}}>
        <P>
            Bio (optional)
          </P>
          <TextInput
            placeholder="About your self"
            defaultValue={bio}
            onChangeText={(bio)=>setSetBio(bio)}
            placeholderTextColor={config.defaultFontColor}
            multiline={true}
            numberOfLines={4}
            style={[styles.textBox,styles.textArea]}
          />
        </View>
        <View style={{marginTop:  responsiveHeight(4)}}>
        <Btn 
                        label={'Submit'}
                        onPress={() => UpdateProfile()}
                        style={{backgroundColor:COLORS.green}}
                    />
        </View>            
      </ScrollView>
             <RBSheet
                            height={responsiveHeight(20)}
                            animationType='slide'
                            ref={refRBSheet}
                            closeOnDragDown={true}
                            closeOnPressMask={false}
                            customStyles={{
                                wrapper: {
                                    backgroundColor: "rgba(0,0,0,0.8)"
                                },
                                draggableIcon: {
                                    backgroundColor: "#000"
                                },
                                container: {
                                    backgroundColor:COLORS.light,
                                    borderRadius:responsiveWidth(2),
                                    borderColor:COLORS.dark,
                                    borderWidth:responsiveWidth(0.5)
                                }
                            }}
                        >
                            <UserPrefence />
                        </RBSheet>
                        <Loader visible={isloading} />
                       </SafeAreaView>
   
 
  );
};

export default UserDetail;

const styles = StyleSheet.create({
  maincontainer: {
      flex: 1,
      width: '100%',
      backgroundColor:config.backgroundColor,
    },
    header: {
      marginBottom: 10
    },
    bottomSliderFont:{
      marginLeft:15,
      color:'#000',
      fontSize:16,
      fontWeight:'800'
    },
    textBox:{
      marginTop:responsiveFontSize(1),
      fontSize: responsiveFontSize(2.3),
      color:config.defaultFontColor,
      borderWidth: responsiveHeight(0.2),
      borderRadius:responsiveWidth(2),
      textAlignVertical: 'top',
      borderColor: config.defaultBottomBtnColor,
      ...Platform.select({
        ios: {
         height:responsiveHeight(5)
        }
      }),
    },
    textArea:{
       height:responsiveHeight(7),
       ...Platform.select({
        ios: {
         height:responsiveHeight(10)
        }
      }),
    } 

});