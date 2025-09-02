import React from 'react';
import {View, TextInput, TouchableOpacity} from 'react-native';
import Ionic from 'react-native-vector-icons/Ionicons';
import config from '../../../config';
import { useNavigation } from '@react-navigation/native';

const SearchBox = () => {
  const navigation =useNavigation()
  return (
    <TouchableOpacity
     onPress={()=>navigation.navigate('Searchdata')}
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        paddingVertical: 10,
        position: 'relative',
        backgroundColor:config.backgroundColor
      }}>
      <Ionic
        name="search"
        style={{
          fontSize: 18,
          opacity: 0.7,
          position: 'absolute',
          zIndex: 1,
          left: 17,
        }}
      />
      <View
        style={{
          width: '100%',
          backgroundColor: '#EBEBEB',
          borderRadius: 7,
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 15,
          height:35,
          padding: 4,
          paddingLeft: 40,
        }}
      />
    </TouchableOpacity>
  );
};

export default SearchBox;