import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, Image, StatusBar, TextInput, StyleSheet, Text } from 'react-native';
import { windowHeight, windowWidth } from '../../utils/Dimentions';
import FormButton from '../../components/FormButton';
import COLORS from '../../components/Color';
import { CountryPicker } from "react-native-country-codes-picker";
import { showMessage } from "react-native-flash-message";
import { ApiURL } from '../../helpers/axios';
import axios from 'react-native-axios';
import Loader from '../../components/Loader';
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import Fontisto from 'react-native-vector-icons/Fontisto'
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

const SignupScreen = ({ navigation }) => {
  const [show, setShow] = useState(false);
  const [countryCode, setCountryCode] = useState('+91');
  const [phoneNo, setPhoneNo] = useState('');
  const [id_cms_privileges, setId_cms_privileges] = useState('2');
  const [isLoading, setIsLoading] = useState(false);


  const sendOtp = async () => {
    if (phoneNo?.trim() == "") {
      showMessage({
        type: 'danger',
        icon: 'danger',
        message: 'You cannot leave email field empty!'
      })
    }
    else {
      setIsLoading(true);
      // let res =await UserDetailAfterLogin(phoneNo)
      // console.log('ressssss', res)

      try {
        const res = await axios.post(`${ApiURL}login`, { email: phoneNo, id_cms_privileges: id_cms_privileges});
        setIsLoading(false);
        console.log(';eeeeee', res?.data, phoneNo, id_cms_privileges);
        navigation.navigate('otp', { countryCode: countryCode, phoneNo: phoneNo, otp: res?.data?.data?.otp });
      }
      catch (error) {
        setIsLoading(false);
        showMessage({
          type: 'danger',
          icon: 'danger',
          message: `ERROR: ${error}`
        })
      }
    }
  }

  const UserDetailAfterLogin = async (userId) => {
    try {
      const email = `${userId}`;
      const password = `doemakersinc@2407`;

      const userCredentials = await auth().signInWithEmailAndPassword(email, password);
      const uid = userCredentials.user.uid;

      const userDoc = firestore().collection('users').doc(uid);
      const snapshot = await userDoc.get();

      if (!snapshot.exists) {
        throw new Error('User document not found in Firestore');
      }

      return [uid, snapshot.data()];
    } catch (error) {
      console.error('Login failed:', error.code, error.message);
      throw error;
    }
  };




  return (

    <View style={styles.container}>
      <View style={{ width: '100%', justifyContent: 'center', alignItems: 'center' }}>
        <Image source={require('../../assets/appLogo.jpeg')} style={{ width: responsiveWidth(40), height: responsiveWidth(40) }} resizeMode='contain' />
      </View>


      <View style={styles.inputContainer}>
        {/* <TouchableOpacity
          onPress={() => setShow(true)}
          style={{
            width: '100%',
            height: 40,
            display: 'flex',
            alignSelf: 'center',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#f9fafd',

          }}
        >
          <Text style={{
            color: COLORS.black,
            fontSize: 16
          }}>
            {countryCode}
          </Text>
        </TouchableOpacity> */}

        {/* <CountryPicker
          style={{
            modal: {
              height: '50%',
              color: 'red'
            },
            textInput: {
              color: COLORS.black
            },
            dialCode: {
              color: COLORS.black
            },
            countryName: {
              color: COLORS.black
            }
          }}

          show={show}
          pickerButtonOnPress={(item) => {
            setCountryCode(item.dial_code);
            setShow(false);
          }}
        /> */}

        {/* <TextInput
          style={styles.input}
          placeholder={'Enter Phone Number'}
          keyboardType='numeric'
          placeholderTextColor={COLORS.black}
          onChangeText={(phone) => setPhoneNo(phone)}
        /> */}


        <TouchableOpacity
          onPress={() => setShow(true)}
          style={{
            width: '100%',
            height: 40,
            display: 'flex',
            alignSelf: 'center',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#f9fafd',

          }}
        >
          {/* <Text style={{
            color: COLORS.black,
            fontSize: 16
          }}>
            {countryCode}
          </Text> */}
          <Fontisto name='email' size={20} color={'grey'} />
        </TouchableOpacity>

        <TextInput
          style={styles.input}
          placeholder={'Email address'}
          keyboardType='email-address'
          placeholderTextColor={COLORS.black}
          onChangeText={(phone) => setPhoneNo(phone)}
        />

      </View>



      <FormButton onPress={() => sendOtp()}
        buttonTitle="Get OTP"
      />

      <View style={styles.textPrivate}>
        <Text style={styles.color_textPrivate}>
          By registering, you confirm that you accept our{' '}
        </Text>
        <TouchableOpacity onPress={() => navigation.navigate('TermOfService')}>
          <Text style={[styles.color_textPrivate, { color: '#e88832' }]}>
            Terms of service
          </Text>
        </TouchableOpacity >
        <Text style={styles.color_textPrivate}> and </Text>
        <TouchableOpacity onPress={() => navigation.navigate('PrivacyPolicy')}>
          <Text style={[styles.color_textPrivate, { color: '#e88832' }]}>
            Privacy Policy
          </Text>
        </TouchableOpacity>
      </View>
      <Loader visible={isLoading} />
    </View>

  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: COLORS.white,
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    flexDirection: 'column',
  },
  inputContainer: {
    marginTop: responsiveHeight(3),
    marginBottom: 10,
    width: '24%',
    height: windowHeight / 15,
    borderColor: '#ccc',
    borderRadius: 3,
    borderWidth: 1,
    display: "flex",
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  text: {
    fontFamily: 'Kufam-SemiBoldItalic',
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 10,
    color: COLORS.black,
  },
  navButton: {
    marginTop: 15,
  },
  navButtonText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#2e64e5',
    fontFamily: 'Lato-Regular',
  },
  textPrivate: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: 35,
    justifyContent: 'center',
  },
  color_textPrivate: {
    fontSize: 13,
    fontWeight: '400',
    fontFamily: 'Lato-Regular',
    color: 'grey',
  },
  input: {
    borderColor: COLORS.gray,
    borderWidth: 1,
    padding: 10,
    fontSize: 14,
    color: COLORS.black,
    width: windowWidth / 1.5,
    height: windowHeight / 15,
  },





});
