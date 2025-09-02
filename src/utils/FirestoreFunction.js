import firestore from '@react-native-firebase/firestore';
//import storage from '@react-native-firebase/storage';
import auth from "@react-native-firebase/auth";
import { postData } from '../helpers/axios';

export const NotificationPost = async (data, userId) => {
  firestore()
    .collection('notification')
    .add(data)
    .then(() => {
      console.log('User added!');
    });
}
export const addUserDetail = async (data, userId) => {

  const chatCheck = await firestore()
    .collection('users')
    .where('email', '==', userId)
    .get();
  if (chatCheck.docs.length == 0) {
    try {
      const userCredentials = await auth().createUserWithEmailAndPassword(`${userId}`, `doemakersinc@2407`);
      await firestore()
        .collection('users')
        .doc(userCredentials.user.uid)
        .set(data)
    }
    catch (error) {
      console.log(error.code);
    }
  }
}

export const detailUpdate = async (data, userId, mobileNo) => {
  const webdata = data;
  webdata.mobileNo = mobileNo;
  try {
    await postData('profile-update', webdata);
    const chatrooms = firestore().collection('users').doc(`${userId}`);
    await chatrooms.update(data);
  } catch (error) {
    console.log('errrrrrrrr',error)
  }

}

export const UserDetailAfterLogin = async (userId) => {
  const userCredentials = await auth().signInWithEmailAndPassword(`${userId}`, `doemakersinc@2407`);
  const chatrooms = firestore().collection('users').doc(await userCredentials?.user?.uid);
  const chatCheck = await chatrooms.get();
  const result = [await userCredentials.user.uid, chatCheck.data()]
  return result;
}



export const UploadProfileImage = async (path, filename) => {
  // const url =  storage().ref(`${filename}doemakersinc`);
  // await url.putFile(path);      
  // const getUrl = await storage().ref(`${filename}doemakersinc`).getDownloadURL();
  // //profile update
  // detailUpdate({'profileImg':getUrl},filename)
  console.log('getUrl');
}

export const fetchVideo = async (videoPerLoad) => {
  const allVideo = new Array();
  const querySnapshot = await firestore()
    .collection('uservideos')
    .orderBy('createdAt', 'desc').limit(videoPerLoad).get();
  const lastVisible = querySnapshot.docs[querySnapshot.docs.length - 1];
  querySnapshot.forEach((doc) => {
    let postData = doc.data();
    postData.postId = doc.id;
    allVideo.push(postData);
  });
  return { allVideo, lastVisible };
}

export const moreFetchVideo = async (startAfterVideo, videoPerLoad) => {
  const allVideo = new Array();
  const querySnapshot = await firestore()
    .collection('uservideos')
    .orderBy('createdAt', 'desc')
    .startAfter(startAfterVideo)
    .limit(videoPerLoad).get();
  const lastVisible = querySnapshot.docs[querySnapshot.docs.length - 1];
  querySnapshot.forEach((doc) => {
    let postData = doc.data();
    postData.postId = doc.id;
    allVideo.push(postData);
  });
  return { allVideo, lastVisible };
}

export const PostUpload = async (data) => {
  try {
    const result = await postData('post-insert', data)
    console.log('result',result)
    firestore()
    .collection('post')
    .add(data)
    .then(() => {
      console.log('User added!');
    }).catch((error)=>{
      console.log(error.message);
    });
  } catch (error) {
    console.log(error.message)
  }
}

export const fetchHomeData = async (startAfterVideo, videoPerLoad) => {
  const allVideo = new Array();
  const querySnapshot = await firestore()
    .collection('post')
    .orderBy('created_at', 'desc')
    .startAfter(startAfterVideo)
    .limit(videoPerLoad).get();
  const lastVisible = querySnapshot.docs[querySnapshot.docs.length - 1];
  querySnapshot.forEach((doc) => {
    let postData = doc.data();
    postData.postId = doc.id;
    allVideo.push(postData);
  });
  return { allVideo, lastVisible };
}
export const fetchMoreHomeData = async (startAfterVideo, videoPerLoad) => {
  const allVideo = new Array();
  const querySnapshot = await firestore()
    .collection('post')
    .orderBy('created_at', 'desc')
    .startAfter(startAfterVideo)
    .limit(videoPerLoad).get();
  const lastVisible = querySnapshot.docs[querySnapshot.docs.length - 1];
  querySnapshot.forEach((doc) => {
    let postData = doc.data();
    postData.postId = doc.id;
    allVideo.push(postData);
  });
  return { allVideo, lastVisible };
}

export const FollowThis = async ({ loginUserId, searchUserID,
  searchMobile,
  searchName,
  searchProfile, myUserId, myMobile, myName, myProfile }) => {
  //setIsLoading(true)

  const combinedId =
    loginUserId > searchUserID
      ? loginUserId + '-' + searchUserID
      : searchUserID + '-' + loginUserId;

  //loginUserId
  const loginUser = firestore().collection(`users/${loginUserId}/friend`).doc(`${combinedId}`)
  const loginUserdoc = await loginUser.get();
  if (!loginUserdoc.exists) {
    await firestore()
      .collection(`users/${loginUserId}/friend`)
      .doc(`${combinedId}`)
      .set({
        uid: searchUserID,
        mobileNo: searchMobile,
        displayName: searchName,
        photoURL: searchProfile,
        followDate: new Date(),
        followType: `following`
      })

  } else {
    await firestore().collection(`users/${loginUserId}/friend`).doc(combinedId).update({
      uid: searchUserID,
      mobileNo: searchMobile,
      displayName: searchName,
      photoURL: searchProfile,
    });
  }

  //searchUserID
  const searchUser = firestore().collection(`users/${searchUserID}/friend`).doc(`${combinedId}`)
  const searchUserdoc = await searchUser.get();

  if (!searchUserdoc.exists) {
    await firestore()
      .collection(`users/${searchUserID}/friend`)
      .doc(`${combinedId}`)
      .set({
        uid: myUserId,
        mobileNo: myMobile,
        displayName: myName,
        photoURL: myProfile,
        followDate: new Date(), followType: `follower`
      })

  } else {
    firestore().collection(`users/${searchUserID}/friend`).doc(`${combinedId}`).update({
      uid: myUserId,
      mobileNo: myMobile,
      displayName: myName,
      photoURL: myProfile,
    });
  }

}

