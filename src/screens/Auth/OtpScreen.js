//import liraries
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import { showMessage } from "react-native-flash-message";
import OTPInputView from '@twotalltotems/react-native-otp-input'
import { windowHeight, windowWidth } from '../../utils/Dimentions';
import COLORS from '../../components/Color';
import { useNavigation } from '@react-navigation/native';
import Loader from '../../components/Loader';
import FormButton from '../../components/FormButton';
import { responsiveWidth } from 'react-native-responsive-dimensions'
import { addUserDetail, UserDetailAfterLogin } from '../../utils/FirestoreFunction';
import { postData, ApiURL, WebURL, LoginUser } from '../../helpers/axios';
import useAuth from '../../store/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';


const OtpScreen = (props) => {
  const setUser = useAuth(state => state.setUser);
  const { route } = props;
  const [otpTxt, setOtpTxt] = useState('');
  const [minutes, setMinutes] = useState(1);
  const [seconds, setSeconds] = useState(30);
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(false);
  const otpResnd = () => {
    setMinutes(1);
    setSeconds(30);
  }

  const otpVerify = async () => {
    setIsLoading(true);

    if (otpTxt.trim() == "") {
      showMessage({
        type: 'danger',
        icon: 'danger',
        message: 'Please fill otp.'
      })
      setIsLoading(false)
      return false
    }
    else if (otpTxt != route?.params?.otp) {
      console.log("hi", route?.params?.otp, otpTxt);
      showMessage({
        type: 'danger',
        icon: 'danger',
        message: 'Wrong otp.'
      })
      setIsLoading(false)
      return false
    }
    else {
      await addUserDetail({
        profileImg: `${WebURL}public/AppImage/appLogo.jpeg`,
        fullname: "",
        emailId: "",
        mobileNo: route?.params?.phoneNo,
        bio: "",
        loginStatus: 0,
        followers: 0,
        following: 0,
        posts: 0,
        createdAt: new Date(),
      }, route?.params?.phoneNo?.toString());
      let loginData = {
         mobile: "8864957531",
         email: route?.params?.phoneNo,
      };
      setIsLoading(true);
      try {
        const result = await LoginUser('get-otp-user_detail', loginData)
        const firebaseUser = await UserDetailAfterLogin(route?.params?.phoneNo);
        console.log('object',firebaseUser); 
        setUser({
          id: firebaseUser[0],
          ...result, ...firebaseUser[1]
        });
        await AsyncStorage.setItem(
          'user',
          JSON.stringify({
            id: firebaseUser[0],
            ...result, ...firebaseUser[1]
          }),
        );
        setIsLoading(false);
        navigation.reset({
          index: 0,
          routes: [{ name: 'Main' }],
        });
      }
      catch (error) {
        setIsLoading(false);
        showMessage({
          type: 'danger',
          icon: 'danger',
          message: `ERROR: ${error}`
        })
      }

      setIsLoading(false)
    }
  }


  useEffect(() => {
    const interval = setInterval(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1);
      }

      if (seconds === 0) {
        if (minutes === 0) {
          clearInterval(interval);
        } else {
          setSeconds(59);
          setMinutes(minutes - 1);
        }
      }
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [seconds]);

  return (
    <View style={styles.modal}>

      <View style={styles.body}>
        <View style={{
          flex: 1, justifyContent: 'center',
          alignItems: 'center',
        }}>

          <View style={{ width: '100%', justifyContent: 'center', alignItems: 'center' }}>
            <Image source={require('../../assets/appLogo.jpeg')} style={{ width: responsiveWidth(40), height: responsiveWidth(40) }} resizeMode='contain' />
          </View>

          <Text style={styles.title}>OTP Verification</Text>

          <Text style={styles.content}>

            Enter the OTP number just sent you at

            <Text style={styles.phoneNumberText}>
              {route?.params?.phoneNo}
            </Text>

            <Text onPress={() => navigation.goBack()} style={{ fontSize: 16, marginLeft: 10, color: COLORS.red }}>    edit testing otp={route.params.otp}</Text>

          </Text>
          <View style={{ width: '70%' }}>
            <OTPInputView
              style={{ width: '95%', height: 50, color: COLORS.black }}
              pinCount={4}
              autoFocusOnLoad={false}
              keyboardAppearance="dark"
              keyboardType="number-pad"
              codeInputFieldStyle={styles.underlineStyleBase}
              codeInputHighlightStyle={styles.underlineStyleHighLighted}
              onCodeFilled={(code => {
                setOtpTxt(code)
                console.log(`Code is ${code}, you are good to go!`)
              })}
            />
          </View>
          <View style={{ width: '90%', }}>
            <FormButton onPress={() => otpVerify()}
              buttonTitle="Verify"
            />
          </View>


          {seconds > 0 || minutes > 0 ? (
            <View style={{ flexDirection: 'row', marginTop: 10 }}>
              <Text style={{ fontFamily: 'Kufam-SemiBoldItalic', fontSize: 15, color: COLORS.black }}> Resend OTP in : </Text>
              <Text style={{ fontFamily: 'Kufam-SemiBoldItalic', fontSize: 15, color: COLORS.green2 }}>
                {minutes < 10 ? `0${minutes}` : minutes}:
                {seconds < 10 ? `0${seconds}` : seconds}
              </Text>
            </View>
          ) : (
            <View style={{ flexDirection: 'row', marginTop: 10 }}>
              <Text style={{ fontFamily: 'Kufam-SemiBoldItalic', fontSize: 15, color: COLORS.black }}>Didn't recieve code?</Text>
              <TouchableOpacity onPress={() => otpResnd()}>
                <Text style={{ fontFamily: 'Kufam-SemiBoldItalic', fontSize: 15, marginLeft: 10, color: COLORS.red }}>resend OTP</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
      <Loader visible={isLoading} />
    </View>

  );
};

// define your styles
const styles = StyleSheet.create({
  modal: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(100, 100, 100, 0.5);',
    color: COLORS.black
  },
  body: {
    width: "100%",
    height: windowHeight,
    borderRadius: 10,
    backgroundColor: '#fff',
    color: COLORS.black
  },
  title: {
    fontSize: 20,
    fontFamily: 'Kufam-SemiBoldItalic',
    lineHeight: 20 * 1.4,
    marginHorizontal: 20,
    color: COLORS.black
  },
  content: {
    fontSize: 20,
    fontFamily: 'Kufam-SemiBoldItalic',
    marginTop: 10,
    marginBottom: 20,
    marginHorizontal: 20,
    color: COLORS.black
  },
  phoneNumberText: {
    fontSize: 18,
    fontFamily: 'Kufam-SemiBoldItalic',
    lineHeight: 18 * 1.4,
    color: COLORS.yellow,
  },
  headerContainer: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 20,
    color: COLORS.black
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: 'Kufam-SemiBoldItalic',
    lineHeight: 20 * 1.4,
    width: (windowWidth / 100) * 80,
    textAlign: 'center',
    color: COLORS.black
  },

  signinButton: {
    backgroundColor: COLORS.skyBlue,
    borderRadius: 8,
    marginHorizontal: 20,
    width: '90%',
    height: (windowHeight / 100) * 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    color: COLORS.black
  },
  signinButtonText: {
    fontSize: 18,
    lineHeight: 18 * 1.4,
    color: COLORS.white,
    fontFamily: 'Kufam-SemiBoldItalic',
  },
  borderStyleBase: {
    width: 30,
    height: 45,
    color: COLORS.black
  },

  borderStyleHighLighted: {
    borderColor: COLORS.black,
    color: COLORS.black
  },

  underlineStyleBase: {
    width: 40,
    height: 45,
    borderWidth: 1,
    color: COLORS.black,
    fontWeight: 'bold'

  },

  underlineStyleHighLighted: {
    borderColor: COLORS.black,
  },


});

//make this component available to the app
export default OtpScreen;
