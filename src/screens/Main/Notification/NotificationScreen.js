//import liraries
import React, { useState,useCallback,useEffect }  from 'react';
import {Wrapper,Header,IconBtn,Left,HeaderTitle, Space} from '../../../components/utils'
import { responsiveFontSize, } from 'react-native-responsive-dimensions';
import { FlatList,ActivityIndicator} from 'react-native';
import NotificationData from './NotificationData';
import useAuth from '../../../store/useAuth';
import Loader from '../../../components/Loader';
import { getData } from '../../../helpers/axios';

let loaderMore=true
const NotificationScreen = ({navigation}) => {
  const userData = useAuth((state)=>state.user);
  const [isloading, setIsLoading] = useState(false);

 //pagination
const [data, setData]=useState([]);
const [skip, setSkip]=useState(1);
const [showLoader,setShowLoader]= useState(false);
const listFooterComponent = useCallback(()=>{
  return(
      <ActivityIndicator style={styles.footer} size='large' />
  )
},[])
 //pagination
 
 const fetchNotification = async()=>{
  let query = `?page=${skip}`;
  try{
  const notification_result = await getData(`notification${query}`);
  if(notification_result.data.length==0){
    setShowLoader(false)
    loaderMore = false;
}
if(notification_result.data.length!=0){
setData([...data, ...notification_result.data])
setSkip(skip+1);
setShowLoader(false);
}
  }catch(error){
    console.log(error); 
  }
  } 

  useEffect(()=>{
    fetchNotification()
  },[])

  const onEndReached=()=>{
    if(loaderMore){
      fetchNotification()
     setShowLoader(true);
 }
}
    const keyExtractor = useCallback((item)=>item.posts);    
    return (
        <Wrapper>
        <Header>
          <Left>
					<IconBtn icon={'arrowleft'} size={responsiveFontSize(3.5)}
							onPress={() => navigation.goBack()} 
						/>
						<HeaderTitle>Notifications</HeaderTitle>
					</Left>	
        </Header>
		   <Container>
		   <FlatList
          data={data}
          onEndReached={onEndReached}
          listFooterComponent={showLoader&&listFooterComponent}
          renderItem={({ item, index }) => <NotificationData data={item} index={index}/>}
          keyExtractor={keyExtractor}
        />
        </Container>
        <Loader visible={isloading} />
        </Wrapper>
    );
};



//make this component available to the app
export default NotificationScreen;

