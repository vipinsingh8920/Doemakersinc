//import liraries
import React, { memo,useState } from 'react';
import { View, Text, StyleSheet,Image, TouchableOpacity } from 'react-native';
import {responsiveFontSize, responsiveWidth } from 'react-native-responsive-dimensions';
import Ionic from 'react-native-vector-icons/Ionicons';
import config from '../../../config';
import { useNavigation } from '@react-navigation/native';
// create a component
const NotificationData = ({data,index}) => {
  const navigation = useNavigation();
  const [follow, setFollow] = useState(data.follow);
  const [close, setClose] = useState(false);
  const closeFollowRequest = (id)=>{
    console.log(id);
    setClose(true);
  }
    return (
      <View key={index}>
      {close ? null : (
        <View
          style={{
            paddingVertical: 10,
            flexDirection: 'row',
            width: '100%',
            justifyContent: 'space-between',
          }}>
          <View>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('FriendProfile', {
               item:data
                })
              }
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                maxWidth: '64%',
              }}>
              <Image
                source={{uri:data.photo}}
                style={{
                  width: 45,
                  height: 45,
                  borderRadius: 100,
                  marginRight: 10,
                }}
              />
              {data.type=='comment'?
              <View style={{width: '100%'}}>
              <Text style={{color: config.defaultFontColor,fontSize: 14, fontWeight: 'bold'}}>
                {data.name}
              </Text>
               <Text style={{color: config.defaultFontColor,fontSize: 12, opacity: 0.6}}>
                {data.time_ago}
                    <Ionic name="time-outline" size={responsiveFontSize(1.6)} />
              </Text>
              <Text style={{color: config.defaultFontColor,fontSize: 12, opacity: 0.6}}>
                Commented:
              </Text>
              <Text style={{color: config.defaultFontColor,fontSize: 12, opacity: 0.6}}>
              {data.notification}
              </Text>
            </View>
                :
              <View style={{width: '100%'}}>
                <Text style={{color: config.defaultFontColor,fontSize: 14, fontWeight: 'bold'}}>
                  {data.name}
                </Text>
                 <Text style={{color: config.defaultFontColor,fontSize: 12, opacity: 0.6}}>
                  {data.time_ago}
                      <Ionic name="time-outline" size={responsiveFontSize(1.6)} />
                </Text>
                <Text style={{color: config.defaultFontColor,fontSize: 12, opacity: 0.6}}>
                {data.notification}
                </Text>
              </View>
             }
            </TouchableOpacity>
          </View>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            
                <TouchableOpacity
                  style={{
                    width: follow ? 90 : 68,
                  }}>
                  {data.thumbnail!=null&&  
                  <Image source={{uri:data.thumbnail}} resizeMode='contain' style={{width:responsiveWidth(10),height:responsiveWidth(10)}} /> }
                </TouchableOpacity>
              
            
          </View>
        </View>
      )}
    </View>
      );

};

//make this component available to the app
export default memo(NotificationData);

const styles = StyleSheet.create({
	profileImage: {
	  width: responsiveWidth(15.2),
	  height: responsiveWidth(15.2),
	  borderRadius: responsiveWidth(15.2),
	  borderWidth: 1
	},
	notifContainer: {
	  flexDirection: "row",
      justifyContent:'space-between',
	  alignItems: "center",
	}
  });