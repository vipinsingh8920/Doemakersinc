import React, { useEffect, useState, memo } from 'react'
import { View, Image, StyleSheet, Text, StatusBar, TouchableOpacity } from 'react-native'
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionic from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
  MenuProvider
} from 'react-native-popup-menu';
import { responsiveFontSize, responsiveWidth, responsiveHeight } from 'react-native-responsive-dimensions'
import COLORS from './Color';
import config from '../config';
import { useNavigation, useRoute } from '@react-navigation/native';
import Story from '../screens/Main/Stories/Story';
import useAuth from '../store/useAuth';
import { WebURL, getData } from '../helpers/axios';

let loaderMore = true
const Stories = ({ photo }) => {
  const userData = useAuth((state) => state.user);

  // console.log('fffffff',userData.webData.data.detail.get_user_detail.id)//66

  //pagination
  const [data, setData] = useState([]);
  const [skip, setSkip] = useState(1);
  const [showLoader, setShowLoader] = useState(false);
  //pagination

  const fetchFriend = async () => {
    let query = `?page=${skip}`;
    try {
      const friend_result = await getData(`friends${query}`);
      if (friend_result.data.length == 0) {
        setShowLoader(false)
        loaderMore = false;
      }
      if (friend_result.data.length != 0) {
        setData([...data, ...friend_result.data])    
        setSkip(skip + 1);
        setShowLoader(false);
      }

    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchFriend()
  }, [])

  const onEndReached = () => {
    if (loaderMore) {
      fetchFriend()
      setShowLoader(true);
    }
  }


  const navigation = useNavigation()
  return (
    <MenuProvider style={styles.menuProviderLayout}>
      <StatusBar color={config.primaryColor} backgroundColor={config.backgroundColor} barStyle={config.layoutMode == 'dark' ? 'light-content' : 'dark-content'} />
      <View style={styles.topHeader}>
        <Image source={{ uri: `${WebURL}public/AppImage/homepagelogo.png` }} style={styles.logoImage} resizeMode='contain' />
        <View style={{ flexDirection: 'row' }}>

          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('UserList')}>
            <Entypo name='users' size={23} color={config.defaultFontColor} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.button}>

            <Menu>
              <MenuTrigger>
                <Feather name="more-vertical" size={23} color={config.defaultFontColor} />
              </MenuTrigger>
              <MenuOptions
                customStyles={{
                  optionsContainer: {
                    borderRadius: responsiveWidth(2),
                    width: '37%',
                    backgroundColor: config.backgroundColorSearch
                  },
                }}
              >
                <MenuOption
                  onSelect={() => navigation.navigate('VideoRecordScreen', {
                    type: `post`,
                  })}
                  customStyles={{
                    optionWrapper: {
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginHorizontal: responsiveWidth(1),
                    },
                  }}
                >
                  <Text style={{ fontSize: responsiveFontSize(2.1), fontWeight: 'bold', color: config.defaultFontColor }}>Post</Text>
                  <FontAwesome
                    name="edit"
                    style={{ fontSize: responsiveFontSize(2.5), color: config.defaultFontColor }}
                  />
                </MenuOption>
                <MenuOption
                  onSelect={() => navigation.navigate('VideoRecordScreen', {
                    type: `story`,
                  })}
                  customStyles={{
                    optionWrapper: {
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginHorizontal: responsiveWidth(1),
                    },
                  }}
                >
                  <Text style={{ fontSize: responsiveFontSize(2.1), fontWeight: 'bold', color: config.defaultFontColor }}>Story</Text>
                  <Ionic
                    name="book-sharp"
                    style={{ fontSize: responsiveFontSize(2.5), color: config.defaultFontColor }}
                  />
                </MenuOption>
                <MenuOption
                  onSelect={() => navigation.navigate('VideoRecordScreen', {
                    type: `videos`,
                  })}
                  customStyles={{
                    optionWrapper: {
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginHorizontal: responsiveWidth(1),
                    },
                  }}
                >
                  <Text style={{ fontSize: responsiveFontSize(2.1), fontWeight: 'bold', color: config.defaultFontColor }}>Videos</Text>
                  <Ionic
                    name="camera-sharp"
                    style={{ fontSize: responsiveFontSize(2.5), color: config.defaultFontColor }}
                  />
                </MenuOption>


              </MenuOptions>
            </Menu>

          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.container}>
        <View style={{ flexDirection: 'column', marginLeft: responsiveFontSize(1.5) }}>
          <TouchableOpacity style={
            styles.avatarWrapper
          } onPress={() => navigation.navigate('VideoRecordScreen', {
            type: `story`,
          })}>
            <Image
              style={[
                {
                  height: 60,
                  width: 60,
                  borderRadius: 100,
                },

              ]}
              source={{ uri: userData.profileImg }}
            // defaultSource={Platform.OS === 'ios' ? DEFAULT_AVATAR : null}
            />
          </TouchableOpacity>

          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[
              {
                ...styles.text,
              }
            ]}
          >
            Your Story
          </Text>
          <View style={styles.AddCardUser}>
            <AntDesign
              name='plus'
              size={15}
              style={{ fontWeight: 'bold' }}
              color={COLORS.white}
            />
          </View>
        </View>
        {data.length > 0 &&
          <Story
            onEndReached={onEndReached}
            showLoader={showLoader}
            data={data}
            duration={10}
          />}

      </View>
      {/* <View style={{width:responsiveWidth(100),borderWidth:responsiveWidth(0.14),borderColor:config.defaultFontColor,marginVertical:responsiveFontSize(1)}}/> */}
    </MenuProvider>
  )
}

export default memo(Stories);

const styles = StyleSheet.create({
  topHeader: {
    width: '100%',
    height: responsiveHeight(7),
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 0,
    paddingBottom: 0,
    paddingLeft: 11,
    paddingRight: 11,
  },
  logoImage: {
    width: responsiveWidth(40),
    height: responsiveWidth(10),

  },
  menuProviderLayout: {
    backgroundColor: config.backgroundColor,
    height: '100%'
  },
  button: {
    width: 31,
    height: responsiveWidth(10),
    borderRadius: responsiveWidth(10) / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  symbol: {
    width: responsiveWidth(2),
    height: responsiveWidth(2),
    borderRadius: responsiveWidth(2) / 2,
    backgroundColor: COLORS.green2,
    position: 'absolute',
    right: responsiveWidth(3.4),
    top: responsiveWidth(1.5),
  },
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 11,
    marginBottom: 20,
    backgroundColor: config.backgroundColor,
  },
  card: {
    width: responsiveWidth(28),
    height: responsiveHeight(20),
    borderColor: config.defaultFontColor,
    borderWidth: responsiveFontSize(0.1),
    borderRadius: responsiveFontSize(1),
  },
  image: {
    width: '100%',
    height: responsiveHeight(16),
    borderTopRightRadius: responsiveFontSize(1),
    borderTopLeftRadius: responsiveFontSize(1),
  },
  AddCardUser: {
    position: 'absolute',
    top: responsiveFontSize(5),
    left: responsiveWidth(12),
    borderColor: config.backgroundColor,
    borderWidth: responsiveFontSize(0.4),
    backgroundColor: '#1777f2',
    borderRadius: responsiveWidth(5),
    width: responsiveWidth(7),
    height: responsiveWidth(7),
    alignItems: 'center',
    justifyContent: 'center'
  },
  cardUser: {
    position: 'absolute',
    top: responsiveWidth(1.5),
    left: responsiveWidth(1.5),
    borderColor: COLORS.defaultFontColor,
    borderRadius: responsiveWidth(5),
    width: responsiveWidth(10),
    height: responsiveWidth(10),
    alignItems: 'center',
    justifyContent: 'center'
  },
  cardFooter: {
    width: '100%',
    position: 'absolute',
    bottom: responsiveHeight(1.4),
    alignItems: 'center',
  },
  text: {
    fontSize: 13,
    fontWeight: 'bold',
    color: config.defaultFontColor,
  },
  avatarWrapper: {
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderColor: 'red',
    borderRadius: 100,
    height: 64,
    width: 64,
  },
});