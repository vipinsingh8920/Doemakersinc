import React from 'react'
import {View,StyleSheet,Image,Platform} from 'react-native';
import DEFAULT_AVATAR from '../screens/Main/Stories/assets/images/no_avatar.png';
import { responsiveWidth } from 'react-native-responsive-dimensions';
const Avatar = ({ source, online, story }) => {
	return (
		<View style={styles.container}>
			<Image style={[styles.image,{borderWidth: story ? 3 : 0}]} source={source}
             defaultSource={Platform.OS === 'ios' ? DEFAULT_AVATAR : null}
            story={story} />
			{online && <View style={{width: 15,height: 15,borderRadius: 8,backgroundColor:'#4bcb1f',
	          position:'absolute',bottom: -2,right: -2,borderWidth: 2,borderColor: '#fff'}} />}
		</View>
	)
}

export default Avatar

const styles = StyleSheet.create({
    container:{
        width:  responsiveWidth(12),
        height: responsiveWidth(12),
        position:'relative',
    },
    image:{
        width: responsiveWidth(12),
        height: responsiveWidth(12),
        borderRadius: responsiveWidth(6),
        borderColor:'#1777f2',
        }
    });