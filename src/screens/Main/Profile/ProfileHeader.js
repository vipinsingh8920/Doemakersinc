import { View } from 'react-native'
import React, { useState, useEffect, memo } from 'react'
import { Center, Container, H2, H5, Btn } from '../../../components/utils';
import { Avatar } from 'react-native-elements';
import config from '../../../config';
import COLORS from '../../../components/Color';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import useAuth from '../../../store/useAuth';
import firestore from '@react-native-firebase/firestore'
import AsyncStorage from '@react-native-async-storage/async-storage';
import Loader from '../../../components/Loader';
import { useNavigation } from '@react-navigation/native';
import { getData } from '../../../helpers/axios';

const ProfileHeader = () => {
  const navigation = useNavigation();
  const [isloading, setIsLoading] = useState(false);
  const userData = useAuth((state) => state.user);
  const [follow, setFollow] = useState(userData.following);
  const [follower, setFollower] = useState(userData.followers);
  const [post, setPost] = useState(userData.posts);
  const [profileImg, setProfileImg] = useState('');


  const LogoutUser = async () => {
    await AsyncStorage.removeItem("user");
    navigation.reset({
      index: 0,
      routes: [{ name: 'Auth' }],
    })
  }


  const countData = postFollowFollowing = async () => {
    const data_result = await getData(`post-follow-following-count?id=${userData?.webData?.data?.detail?.get_user_detail?.uid}`)
    setProfileImg(data_result?.data?.userDetail?.photo)
    setPost(data_result.data.all_post_count)
    setFollow(data_result.data.following)
    setFollower(data_result.data.follower)
  }
  useEffect(() => {
    countData();
  }, [])

  return (
    <Container>
      <Center >
        <Avatar
          source={{ uri: `${userData?.profileImg}` }}
          rounded
          size={responsiveFontSize(18)}
          containerStyle={{
            shadowColor: config.defaultFontColor,
            borderColor: config.defaultFontColor,
            borderWidth: responsiveWidth(0.4),
            marginBottom: -responsiveHeight(5)
          }}
        />
      </Center>
      <Center>
        <H2 style={{ textTransform: 'capitalize', marginTop: responsiveHeight(6) }}>{userData.fullname}</H2>
      </Center>
      <Center>
        <H5 style={{ textAlign: 'center' }}>{userData.bio}</H5>
      </Center>
      <Center>
        <View style={{ width: '80%', flexDirection: 'row', justifyContent: 'center', marginTop: responsiveHeight(2) }}>
          <View style={{ width: '22%', flexDirection: 'row' }}>
            <Btn
              label={'Edit'}
              onPress={() => navigation.navigate('EditProfile', { name: 'kulwant', accountName: "kulwant", profileImage: `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLQUXqMrzrmkxd3QpxGL5bzgxELsztrL1AgQ&usqp=CAU` })}
              style={{ backgroundColor: COLORS.green, borderRadius: responsiveWidth(1.2) }}
            />
          </View>
          <View style={{ width: responsiveWidth(1.2) }} />
          <View style={{ width: '27%', flexDirection: 'row' }}>
            <Btn
              label={'Logout'}
              onPress={() => LogoutUser()}
              style={{ backgroundColor: COLORS.green, borderRadius: responsiveWidth(1.2) }}
            />
          </View>
        </View>
      </Center>
      <Center>
        <View style={{ width: '80%', flexDirection: 'row', justifyContent: 'space-between', marginTop: responsiveHeight(3.2) }}>
          <View style={{ flexDirection: 'column', alignItems: 'center' }}>
            <H2 style={{ fontWeight: 'bold', fontSize: responsiveFontSize(2.7) }}>{post}</H2>
            <P>Posts</P>
          </View>
          <View style={{ flexDirection: 'column', alignItems: 'center' }}>
            <H2 style={{ fontWeight: 'bold', fontSize: responsiveFontSize(2.7) }}>{follower}</H2>
            <P>Followers</P>
          </View>
          <View style={{ flexDirection: 'column', alignItems: 'center' }}>
            <H2 style={{ fontWeight: 'bold', fontSize: responsiveFontSize(2.7) }}>{follow}</H2>
            <P>Following</P>
          </View>
        </View>
      </Center>
      <Loader visible={isloading} />
    </Container>
  )
}

export default memo(ProfileHeader)
