import firestore from '@react-native-firebase/firestore';

export const fetchNotificationData = async(startAfterVideo, videoPerLoad,userId)=>{
    const notification = new Array();
    const querySnapshot = await firestore()
    .collection(`notifications`)
    .orderBy('created_at', 'desc')
    .startAfter(startAfterVideo)
    .limit(videoPerLoad).get();
    const lastVisible = querySnapshot.docs[querySnapshot.docs.length-1];
    querySnapshot.forEach((doc) => {
    let postData = doc.data() ;
    postData.postId = doc. id;
    notification.push (postData);
    });
    return {notification, lastVisible};
  }
  export const fetchMoreNotificationData = async(startAfterVideo, videoPerLoad,userId)=>{
    const notification = new Array();
    const querySnapshot = await firestore()
    .collection(`notifications`)
    .orderBy('created_at', 'desc')
    .startAfter(startAfterVideo)
    .limit(videoPerLoad).get();
    const lastVisible = querySnapshot.docs[querySnapshot.docs.length-1];
    querySnapshot.forEach((doc) => {
    let postData = doc.data() ;
    postData.postId = doc. id;
    notification.push (postData);
    });
    return {notification, lastVisible};
  }