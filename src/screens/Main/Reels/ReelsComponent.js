import React, {useState,useCallback,useEffect} from 'react';
import {SwiperFlatList} from 'react-native-swiper-flatlist';
import {videoData} from '../../../components/Database';
import SingleReel from './SingleReel';
import { getData } from '../../../helpers/axios';
import useAuth from '../../../store/useAuth';

let loaderMore=true
const ReelsComponent = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mute, setMute] = useState(false);
  const userData = useAuth((state)=>state.user);
  const handleChangeIndexValue = ({index}) => {
    setCurrentIndex(index);
  };


    //pagination
    const [data, setData]=useState([]);
    const [skip, setSkip]=useState(1);
    const [showLoader,setShowLoader]= useState(false);
    const listFooterComponent = useCallback(()=>{
      return(
          <ActivityIndicator  size='large' />
      )
    },[])
    const fetchReels = async()=>{
        let query = `?page=${skip}&id=${userData.id}`;
       
        try{
        const image_result = await getData(`reels${query}`);
        if(image_result.data.length==0){
          setShowLoader(false)
          loaderMore = false;
        }
        if(image_result.data.length!=0){
        setData([...data, ...image_result.data])
        setSkip(skip+1);
        setShowLoader(false);
        }
        }catch(error){
          console.log(error); 
        }
      } 
    
    useEffect(()=>{
     fetchReels()
    },[])
    
    const onEndReached=()=>{
      if(loaderMore){
        fetchReels()
       setShowLoader(true);
    }
    }
    //pagination


  return (
    <SwiperFlatList
      vertical={true}
      onChangeIndex={handleChangeIndexValue}
      data={data}
      onEndReached={onEndReached}
      renderItem={({item, index}) => (
        <SingleReel item={item} commentLikeOrNot={item?.like_or_not===item.postId?true:false} index={index} currentIndex={currentIndex} setMute={setMute} mute={mute} />
      )}
      listFooterComponent={showLoader&&listFooterComponent}
      keyExtractor={(item, index) => index}
    />
  );
};

export default ReelsComponent;