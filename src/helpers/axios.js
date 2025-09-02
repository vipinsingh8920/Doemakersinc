import axios from 'react-native-axios';
const url = "https://efsolit.in/doemakersinc/api/";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserDetailAfterLogin } from '../utils/FirestoreFunction';


export const ApiURL = "https://efsolit.in/doemakersinc/api/";
export const WebURL = "https://efsolit.in/doemakersinc/";

export const getData = async (api) => {
    console.log('secret_key', `${await AsyncStorage.getItem('secretkey')}`, `Bearer ${await AsyncStorage.getItem('access_token')}`)
    try {
        const result = await axios.get(url + api, {
            headers: {
                'secretkey': `${await AsyncStorage.getItem('secretkey')}`,
                'Authorization': `Bearer ${await AsyncStorage.getItem('access_token')}`,
            }
        });
        return result.data;
    } catch (error) {
        console.log(error)
    }
}

export const postData = async (api, body) => {
    try {
        const res = await axios.post(url + api, body, {
            headers: {
                'secretkey': `${await AsyncStorage.getItem('secretkey')}`,
                'Authorization': `Bearer ${await AsyncStorage.getItem('access_token')}`,
            }
        });
        return res.data;
    } catch (error) {
        return error;
    }
}

export const LoginUser = async (api, body) => {
    try {
        const firebaseUser = await UserDetailAfterLogin(body?.email);
        const res = await axios.post(url + api, body);
        const webData = res.data;
        const firebaseData = JSON.parse(JSON.stringify(firebaseUser));
        return { firebaseData, webData };
    } catch (error) {
        return error;
    }
}

export const putData = async (api, body) => {
    axios.put(url + api, body, {
        headers: {
            'secretkey': `${await AsyncStorage.getItem('secretkey')}`,
            'Authorization': `Bearer ${await AsyncStorage.getItem('access_token')}`,
        }
    }).then(function (response) {
        console.log(response);
    }).catch(function (error) {
        console.log(error);
    });
}
export const deleteData = async (api, body) => {
    axios.put(url + api, {
        headers: {
            'secretkey': `${await AsyncStorage.getItem('secretkey')}`,
            'Authorization': `Bearer ${await AsyncStorage.getItem('access_token')}`,
        }
    }).then(function (response) {
        console.log(response);
    }).catch(function (error) {
        console.log(error);
    });
}

export const DocumentUplod = async (imgUri, type = "") => {
    if (type == 'video') {
        let formdata = new FormData();
        formdata.append(`image`, { uri: imgUri, name: 'image.jpg', type: 'image/jpeg' })
        formdata.append(`type`, type)

        const res = await axios.post(`${url}uploadData`, formdata, {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'multipart/form-data',
            }
        });
        return res.data;
    } else {
        let formdata = new FormData();
        formdata.append(`image`, { uri: imgUri, name: 'image.jpg', type: 'image/jpeg' })
        formdata.append(`type`, type)

        const res = await axios.post(`${url}uploadData`, formdata, {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'multipart/form-data',
            }
        });
        return res.data;
    }
}
