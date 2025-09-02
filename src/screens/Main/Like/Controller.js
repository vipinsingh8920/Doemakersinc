import firestore from '@react-native-firebase/firestore';



export const fetchLikeData = async(startAfterVideo, videoPerLoad,postId)=>{
  const allVideo = new Array();
  const querySnapshot = await firestore()
  .collection(`post/${postId}/likes`)
  .orderBy('created_at', 'desc')
  .startAfter(startAfterVideo)
  .limit(videoPerLoad).get();
  const lastVisible = querySnapshot.docs[querySnapshot.docs.length-1];
  querySnapshot.forEach((doc) => {
  let postData = doc.data() ;
  postData.postId = doc. id;
  allVideo.push (postData);
  });
  return {allVideo, lastVisible};
}
export const fetchMoreLikeData = async(startAfterVideo, videoPerLoad,postId)=>{
  const allVideo = new Array();
  const querySnapshot = await firestore()
  .collection(`post/${postId}/likes`)
  .orderBy('created_at', 'desc')
  .startAfter(startAfterVideo)
  .limit(videoPerLoad).get();
  const lastVisible = querySnapshot.docs[querySnapshot.docs.length-1];
  querySnapshot.forEach((doc) => {
  let postData = doc.data() ;
  postData.postId = doc. id;
  allVideo.push (postData);
  });
  return {allVideo, lastVisible};
}
