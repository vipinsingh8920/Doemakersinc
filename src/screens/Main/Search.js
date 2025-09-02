
import React, { useState,useEffect } from 'react';
import { FlatList, StyleSheet,TextInput,TouchableOpacity,View } from 'react-native';
import {ListItem, Avatar} from 'react-native-elements';
import { useNavigation } from '@react-navigation/native';
import { Header,Left,IconBtn,HeaderTitle,Wrapper } from '../../components/utils';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import config from '../../config';
import useAuth from '../../store/useAuth';
import Loader from '../../components/Loader';
import Octicons from 'react-native-vector-icons/Octicons'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { getData } from '../../helpers/axios';


const Search = () => {
  const [search, setSearch] = useState('');  
  const user = useAuth((state)=>state.user);
  const navigation = useNavigation();
  const [data,setData]=useState([])
  const [isloading,setIsLoading]=useState(false);

  const SearchUser=async(item)=>{
    try{
      setIsLoading(true)
     const result=await getData(`search-user?search=${item}&userId=${user.webData.data.detail.id}`);
     setIsLoading(false)
     setData(result.data)
    }catch(error){
      console.log(error);
      setIsLoading(false)
    }
  }

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if(search.trim()!=""){
        SearchUser(search.trim())
      }
    }, 1000)

    return () => clearTimeout(delayDebounceFn)
  }, [search])

  const renderItem = ({item}) => {
    return(
    <ListItem  bottomDivider 
    onPress={() =>
      navigation.navigate('FriendProfile', {id:item.id,name:item.name,photo:item.photo,mobile:item.mobile})
    }
    containerStyle={{paddingVertical:responsiveHeight(1),marginVertical:responsiveHeight(0.4),backgroundColor:config.backgroundColor}}>
      <Avatar 
      source={{uri: `${item.photo}`}} 
      rounded
      title={item.name}
      size="medium" />
      <View style={{flexDirection:'row',justifyContent:'space-between'}}>
      <ListItem.Content>
        <ListItem.Title style={{fontSize:responsiveFontSize(2.4),color:config.defaultFontColor}}>
          {item.name}
        </ListItem.Title>
        <ListItem.Subtitle 
        style={{fontSize:responsiveFontSize(1.7),color:config.defaultFontColor}}  numberOfLines={1}>
         {item.email}
        </ListItem.Subtitle>
        <ListItem.Subtitle 
        style={{fontSize:responsiveFontSize(1.7),color:config.defaultFontColor}}  numberOfLines={1}>
         {item.mobile}
        </ListItem.Subtitle>
      </ListItem.Content>
      
      </View>

    </ListItem>
  )};

  return (
     <Wrapper>
         <Header>
          <Left>
					<IconBtn icon={'arrowleft'} size={responsiveFontSize(3.5)}
							onPress={() => navigation.goBack()} 
						/>
						<HeaderTitle>Search friend</HeaderTitle>
		  </Left>	
     
        </Header>
      <View style={{width:'100%',
      height:45,
      borderRadius:8,
      borderColor:config.defaultFontColor,
      borderWidth:1,justifyContent:'space-between',
      alignItems:'center',flexDirection:'row'}}>
       <View style={{width:40,justifyContent:'center',alignItems:'center'}}>
         <Octicons name="search"  color={config.defaultFontColor} size={25} />
       </View>
       <View>
         <TextInput
         placeholder="Enter name,email,mobile no..."
         onChangeText={(search)=>setSearch(search)}
         value={search}
         placeholderTextColor={config.defaultFontColor}
         style={styles.textBox}
         />
       </View>
        <TouchableOpacity onPress={()=>setSearch('')} style={{width:40,justifyContent:'center',alignItems:'center'}}>
        {search&&
         <Ionicons name="close" color={config.defaultFontColor} size={25} />}
        </TouchableOpacity>
       </View>
       <View style={{marginTop:responsiveHeight(1.5)}}>
      <FlatList
        showsVerticalScrollIndicator={false}
        keyExtractor={(item, index) => index}
        data={data}
        renderItem={renderItem}
      />
      </View>
      <Loader visible={isloading} />
   </Wrapper>
  );
};

export default Search;

const styles = StyleSheet.create({
  textBox:{
    color:config.defaultFontColor,
    width:responsiveWidth(70),
  }
});