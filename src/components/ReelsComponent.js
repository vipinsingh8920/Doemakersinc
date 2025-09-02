import React, {useState,useEffect} from 'react';
import {SwiperFlatList} from 'react-native-swiper-flatlist';
import { fetchReelsData,fetchMoreReelsData } from '../screens/Main/Reels/ReelsController';
import SingleReel from './SingleReel';

const ReelsComponent = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleChangeIndexValue = ({index}) => {
    console.log('current',index);
    setCurrentIndex(index);
  };
 


   //pagination
   const [isloading, setIsLoading] = useState(false);
   const [allVideoData,setvideoData]=useState(new Array())
   const [startAfter, setStartAfter]=useState(Object);
   const [lastVideo, setLastVideo]=useState(false);
   const [videoPerLoad] = useState(5);
   const [loadComment, setLoadComment] = useState(false);

   async function fetcData(){
      try{
     if(!lastVideo){
     const videoData = await fetchReelsData(startAfter,videoPerLoad,`video`)
     setvideoData([...allVideoData, ...videoData.allVideo]);
     setStartAfter(videoData.lastVisible);
     videoData.allVideo.length==0?setLastVideo(true):setLastVideo(false);
     setIsLoading(false)
     }
     setIsLoading(false)
    }catch(error){
      console.log(error.message)
    }
   }

   async function fetcMoreData(){
    try{
     if(!lastVideo){
     const videoData = await fetchMoreReelsData(startAfter,videoPerLoad,`video`)
     setvideoData([...allVideoData, ...videoData.allVideo]);
     setStartAfter(videoData.lastVisible);
     videoData.allVideo.length==0?setLastVideo(true):setLastVideo(false);
     }
    }catch(error){
      console.log(error.message)
    }
   }
    useEffect(()=>{
     setIsLoading(true)
     fetcData()
   },[loadComment]);
   //pagination
  
  return (
    <SwiperFlatList
      vertical={true}
      onChangeIndex={handleChangeIndexValue}
      data={allVideoData}
      onEndReached={fetcMoreData}
      renderItem={({item, index}) => (
        <SingleReel item={item} index={index} currentIndex={currentIndex} />
      )}
      keyExtractor={(item, index) => index}
    />
  );
};

export default ReelsComponent;