import React, {useState} from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
  Text,
  SafeAreaView,
  StyleSheet
} from 'react-native';
import { responsiveFontSize, responsiveHeight } from 'react-native-responsive-dimensions';
import SearchBox from './SearchBox';
import SearchContent from './SearchContent';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionic from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import { Wrapper } from '../../../components/utils';
import config from '../../../config';
const SearchScreen = () => {
  const [image, setImage] = useState(null);
  const [search, setsearch] = useState(''); 
  
  const getData = data => {
    setImage(data);
  };

  const windowWidth = Dimensions.get('window').width;
  const windoeHeight = Dimensions.get('window').height;


  return (
    <Wrapper>
    <SafeAreaView
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor:config.backgroundColor
      }}>
      <ScrollView style={{ borderRadius:7}} showsVerticalScrollIndicator={false}>
       <SearchBox /> 
        <SearchContent data={getData} />
        <TouchableOpacity
          style={{
            margin: 25,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <AntDesign name="pluscircleo" style={{fontSize: 40, opacity: 0.5}} />
        </TouchableOpacity>
      </ScrollView>
      {image ? (
        <View
          style={{
            position: 'absolute',
            zIndex: 1,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(52,52,52,0.8)',
          }}>
          <StatusBar backgroundColor="#525252" barStyle="dark-content" />
          <View
            style={{
              position: 'absolute',
              top: windoeHeight / 6,
              left: windowWidth / 18,
              backgroundColor: 'white',
              width: '90%',
              height: 465,
              borderRadius: 15,
              zIndex: 1,
              elevation: 50,
              backgroundColor:config.backgroundColor,
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 10,
                paddingHorizontal: 15,
              }}>
              <Image
                source={image}
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 100,
                }}
              />
              <View style={{paddingLeft: 8}}>
                <Text style={{fontSize: 12,color:config.defaultFontColor, fontWeight: '600'}}>
                  the_anonymous_guy
                </Text>
              </View>
            </View>
            <Image source={image} style={{width: '100%', height: '80%'}} />
            <View
              style={{
                justifyContent: 'space-around',
                width: '100%',
                flexDirection: 'row',
                alignItems: 'center',
                padding: 8,
              }}>
              <Ionic name="heart-outline" style={{fontSize: 26,color:config.defaultFontColor}} />
              <Ionic name="person-circle-outline" style={{fontSize: 26,color:config.defaultFontColor}} />
              <Feather name="navigation" style={{fontSize: 26,color:config.defaultFontColor}} />
            </View>
          </View>
        </View>
      ) : null}
    </SafeAreaView>
     </Wrapper>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  searchContainer : {
    elevation:2,
    backgroundColor:config.backgroundColorSearch,
    borderColor:config.backgroundColor,
    borderWidth:1,
    height:responsiveHeight(7),
    borderRadius:7,
    width:'100%',
    marginTop:7
  },
  searchInput : {fontSize:responsiveFontSize(2),color:config.defaultFontColor,opacity:.7},
  searchIcon:{color:config.defaultFontColor,fontSize:responsiveFontSize(2.4)},
  clearIcon:{color:config.defaultFontColor,}
});