import firestore from '@react-native-firebase/firestore';

export const fetchAllVideoData = async(startAfterVideo, videoPerLoad,type)=>{
  try{
  const allVideo = new Array();
    const querySnapshot = await firestore()
    .collection(`post`)
    .orderBy('created_at', 'desc')
    .startAfter(startAfterVideo)
    .limit(videoPerLoad)
    .get();
    const lastVisible = querySnapshot.docs[querySnapshot.docs.length-1];
    querySnapshot.forEach((doc) => {
    let postData = doc.data() ;
    postData.postId = doc. id;
    if(postData.imageorvideo==type){
    allVideo.push (postData);
    }
    });
    return {allVideo, lastVisible};
  }catch(error){
    console.log(error.message)
   }
  }
  export const fetchMoreAllVideoData = async(startAfterVideo, videoPerLoad,type)=>{
    try{
    const allVideo = new Array();
    const querySnapshot = await firestore()
    .collection(`post`)
    .orderBy('created_at', 'desc')
    .startAfter(startAfterVideo)
    .limit(videoPerLoad).get();
    const lastVisible = querySnapshot.docs[querySnapshot.docs.length-1];
    querySnapshot.forEach((doc) => {
    let postData = doc.data() ;
    postData.postId = doc. id;
    if(postData.imageorvideo==type){
      allVideo.push (postData);
      }
    });
    return {allVideo, lastVisible};
  }catch(error){
    console.log(error.message)
   }
  }

  export const fetchAllImageData = async(startAfterVideo, videoPerLoad,type)=>{
     try{
    const allVideo = new Array();
      const querySnapshot = await firestore()
      .collection(`post`)
      .orderBy('created_at', 'desc')
      .startAfter(startAfterVideo)
      .limit(videoPerLoad)
      .get();
      const lastVisible = querySnapshot.docs[querySnapshot.docs.length-1];
      querySnapshot.forEach((doc) => {
      let postData = doc.data() ;
      postData.postId = doc. id;
      if(postData.imageorvideo==type){
      allVideo.push (postData);
      }
      });
      return {allVideo, lastVisible};
     }catch(error){
      console.log(error.message)
     }
    }
    export const fetchMoreAllImageData = async(startAfterVideo, videoPerLoad,type)=>{
      try{
      const allVideo = new Array();
      const querySnapshot = await firestore()
      .collection(`post`)
      .orderBy('created_at', 'desc')
      .startAfter(startAfterVideo)
      .limit(videoPerLoad).get();
      const lastVisible = querySnapshot.docs[querySnapshot.docs.length-1];
      querySnapshot.forEach((doc) => {
      let postData = doc.data() ;
      postData.postId = doc. id;
      if(postData.imageorvideo==type){
        allVideo.push (postData);
        }
      });
      return {allVideo, lastVisible};
     }catch(error){
      console.log(error.message)
     }
    }