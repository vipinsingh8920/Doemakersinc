



import React, { useState, useEffect,useCallback } from 'react';
import { FlatList, StyleSheet, TouchableOpacity, View, ActivityIndicator, Image } from 'react-native';
import { ListItem, Avatar } from 'react-native-elements';
import { SearchBar } from 'react-native-elements';
import firestore from '@react-native-firebase/firestore'
import { useNavigation } from '@react-navigation/native';
import { Header, Left, IconBtn, HeaderTitle, Wrapper, Right, H5 } from '../../components/utils';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import config from '../../config';
import moment, { duration } from 'moment';
import useAuth from '../../store/useAuth';
import { getData } from '../../helpers/axios';
import Loader from '../../components/Loader';

let loaderMore=true
const UserRequest = () => {

  const navigation = useNavigation();
  const [listData, setListData] = useState([]);
  const [search, setsearch] = useState('');
  const [chatuser, setChatUser] = useState([])
  const [isloading, setIsLoading] = useState(false)
  const user = useAuth((state) => state.user);
   
   //pagination
    const [data, setData]=useState([]);
    const [skip, setSkip]=useState(1);
    const [showLoader,setShowLoader]= useState(false);
    const listFooterComponent = useCallback(()=>{
      return(
          <ActivityIndicator style={styles.footer} size='large' />
      )
    },[])

    const fetchData = async()=>{
      let query = `?page=${skip}&my_id=${user.webData.data.detail.id}`;
      try{
       const friend_result = await getData(`friend-profile${query}`);
          if(friend_result.data.length==0){
            setShowLoader(false)
            loaderMore = false;
        }
        if(friend_result.data.length!=0){
        setData([...data, ...friend_result.data])
        setSkip(skip+1);
        setShowLoader(false);
        }
      }catch(error){
        console.log(error); 
      }
      } 
      useEffect(()=>{
        fetchData()
      },[])
    
      const onEndReached=()=>{
        if(loaderMore){
          fetchData()
         setShowLoader(true);
     }
    }
   //pagination

   const FirebaseUserDetail = async(mobile)=>{
    const userCheck = await firestore()
    .collection('users')
    .where('mobileNo','==',mobile)
    .get();
    const userDetail = new Array();
    userCheck.forEach((doc) => {
      let result = doc.data() ;
      result.FireBase_userid = doc. id;
      userDetail.push (result);
      });
      return userDetail;
     } 

  const startChat=async(item)=>{
    setIsLoading(true)
    const resultFirebaseUser =  await FirebaseUserDetail(item.friend_profile.mobile)
     setIsLoading(false) 
    const combinedId =
    user.id > resultFirebaseUser[0].FireBase_userid
        ? user.id+'-'+resultFirebaseUser[0].FireBase_userid
        : resultFirebaseUser[0].FireBase_userid +'-'+ user.id;
        const chatrooms = firestore()
        .collection(`users/${user.id}/friend`).doc(`${combinedId}`);
         const chatCheck = await chatrooms.get();    
         if (!chatCheck.exists) {
            navigation.navigate('ChatWithUser',{item:resultFirebaseUser,combinedId:combinedId,myId:user.id})
         }else{
          navigation.navigate('ChatWithUser',{item:resultFirebaseUser,combinedId:combinedId,myId:user.id})
         }
  }



  

  const renderItem = ({ item, index }) => {
    return (
      <ListItem onPress={() => startChat(item)} bottomDivider containerStyle={{ paddingVertical: responsiveHeight(1), marginVertical: responsiveHeight(0.4), backgroundColor: config.backgroundColor }}>
        <Avatar
          source={{ uri: item.friend_profile.photo }}
          rounded
          title={item.friend_profile.name}
          size="medium" />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <ListItem.Content>
            <ListItem.Title style={{ fontSize: responsiveFontSize(2.4), color: config.defaultFontColor }}>
              {item.friend_profile.name}
            </ListItem.Title>
            <ListItem.Subtitle
              style={{ fontSize: responsiveFontSize(1.7), color: config.defaultFontColor }} numberOfLines={1}>
             {item.friend_profile.email}
            </ListItem.Subtitle>
          </ListItem.Content>
          <ListItem.Content>
            <ListItem.Title style={{ fontSize: responsiveFontSize(2.4), color: config.defaultFontColor, marginLeft: responsiveWidth(7) }}>
             {/* <ZegoSendCallInvitationButton 
               invitees={[{userID:item.uid, userName:item.displayName}]} 
               isVideoCall={false}
               resourceId={'zego_data'}
             />
             <ListItem.Title>
              {'  '}
             </ListItem.Title>
             <ZegoSendCallInvitationButton 
               invitees={[{userID:item.uid, userName:item.displayName}]} 
               isVideoCall={true}
               resourceId={'zego_video_call'}
             /> */}
            </ListItem.Title>
          </ListItem.Content>
        </View>
      </ListItem>
    )
  };

  function searchUser(text){
    if (text) {
      const newData = listData.filter(function (item) {
        const itemData = item.displayName
          ? item.displayName.toUpperCase()
          : ''.toUpperCase();
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setChatUser(newData);
      setsearch(text)
    } else {
      setChatUser(listData);
      setsearch(text)
    }
  }

  return (
    <Wrapper>
      <Header>
        <Left>
          <IconBtn icon={'arrowleft'} size={responsiveFontSize(3.5)}
            onPress={() => navigation.goBack()}
          />
          <HeaderTitle>Friends</HeaderTitle>
        </Left>
        <Right>
          <TouchableOpacity onPress={()=>navigation.navigate('ChatGpt')} style={{alignItems:'center',flexDirection:'row',margin:responsiveWidth(1)}}>
            <H5 style={{color:config.defaultFontColor,marginRight:7}}>Ask me anything ?</H5>
            <Image style={{width:responsiveWidth(7),height:responsiveWidth(7)}} source={require('../../assets/chat-gpt.png')} />
          </TouchableOpacity>
        </Right>
      </Header>
      <View style={{ width: '100%', justifyContent: 'center', alignItems: 'center' }}>
        <SearchBar
          placeholder="Search by name..."
          onChangeText={(val) => searchUser(val)}
          value={search}
          containerStyle={styles.searchContainer}
          inputStyle={styles.searchInput}
          searchIcon={styles.searchIcon}
          clearIcon={styles.clearIcon}
          placeholderTextColor={config.defaultFontColor}
        />
      </View>
      <View style={{ marginTop: responsiveHeight(1.5) }}>
        <FlatList
          showsVerticalScrollIndicator={false}
          keyExtractor={(item, index) => index.toString()}
          data={data}
          renderItem={renderItem}
          onEndReached={onEndReached}
          listFooterComponent={showLoader&&listFooterComponent}
        />
      </View>
      <Loader visible={isloading} />
    </Wrapper>
  )
}

export default UserRequest

const styles = StyleSheet.create({
  searchContainer : {
    elevation:2,
    backgroundColor:config.backgroundColorSearch,
    borderColor:config.backgroundColor,
    borderWidth:1,
    height:responsiveHeight(7),
    borderRadius:10,
    width:'98%',
    marginTop:7
  },
  searchInput : {fontSize:responsiveFontSize(2.4),color:config.defaultFontColor,opacity:.7},
  searchIcon:{color:config.defaultFontColor,fontSize:responsiveFontSize(2.4)},
  clearIcon:{color:config.defaultFontColor,}
});