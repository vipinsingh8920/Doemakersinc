import { Keyboard, KeyboardAvoidingView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState,useCallback,useEffect } from 'react'
import config from '../../../config'
import { Header, Wrapper,Left,IconBtn,HeaderTitle } from '../../../components/utils'
import Loader from '../../../components/Loader'
import { Bubble, GiftedChat, InputToolbar, Send,Composer } from 'react-native-gifted-chat';
import useAuth from '../../../store/useAuth'
import firestore from '@react-native-firebase/firestore'
import { WebURL } from '../../../helpers/axios'
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import COLORS from '../../../components/Color'

const ChatGpt = ({navigation}) => {
    const[question,setQuestion]=useState('')
    const[isloading,setIsLoading]=useState(false)
    const [messages,setMessages]=useState([])
    const user = useAuth((state) => state.user);

    const getAnswer=useCallback(async (messages = [])=>{
        setIsLoading(true)
        const [messageToSend] = messages;
        const newMessage = {
            _id:Math.random().toString(36).substring(7),
            text: messageToSend.text,
            user: {
               _id: user.id,
             avatar:user.profileImg,
            },
            sentBy: user.id,
            sentTo: `ChatGpt${user.id}`,
            createdAt: new Date(),
          };

          const combinedId =
          user.id > `ChatGpt${user.id}`
              ? user.id+'-'+`ChatGpt${user.id}`
              : `ChatGpt${user.id}` +'-'+ user.id;
         // `${WebURL}public/appImage/chat-gpt.png`
        setMessages(previousMessages => GiftedChat.append(previousMessages, newMessage))
         
        firestore().collection('chatGpt')
          .doc(combinedId)
          .collection('messages')
          .add({ ...newMessage, createdAt: firestore.FieldValue.serverTimestamp() })
       fetch("https://api.openai.com/v1/chat/completions",{
        method:"POST",
        headers:{
            "Content-Type":"application/json",
            "Authorization":"Bearer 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"
        },
        body:JSON.stringify({
            
                "model": "gpt-3.5-turbo",
                "messages": [
                  {
                    "role": "system",
                    "content": "You are a helpful assistant."
                  },
                  {
                    "role": "user",
                    "content": `${messageToSend.text}`
                  }
                ]
              
        })
       }).then((responce)=>responce.json()).then(async(data)=>{
      
        console.log(data.choices[0].message.content)
        const newMessage2 = {
            _id:Math.random().toString(36).substring(7),
            text: data.choices[0].message.content,
            user: {
               _id: `ChatGpt${user.id}`,
             avatar:`${WebURL}public/appImage/chat-gpt.png`,
            },
            sentBy: `ChatGpt${user.id}`,
            sentTo: `${user.id}`,
            createdAt: new Date(),
          };

          const combinedId =
          user.id > `ChatGpt${user.id}`
              ? user.id+'-'+`ChatGpt${user.id}`
              : `ChatGpt${user.id}` +'-'+ user.id;
         // `${WebURL}public/appImage/chat-gpt.png`
        setMessages(previousMessages => GiftedChat.append(previousMessages, newMessage2))
         
       await firestore().collection('chatGpt')
          .doc(combinedId)
          .collection('messages')
          .add({ ...newMessage2, createdAt: firestore.FieldValue.serverTimestamp() });
          setIsLoading(false)   
       }).catch((error)=>{
        setIsLoading(false)
        console.log(error)
       })
    },[])
    useEffect(() => {
        // getAllMessages()
        const combinedId =
        user.id > `ChatGpt${user.id}`
            ? user.id+'-'+`ChatGpt${user.id}`
            : `ChatGpt${user.id}` +'-'+ user.id;
        const messageRef = firestore().collection('chatGpt')
          .doc(combinedId)
          .collection('messages')
          .orderBy('createdAt', "desc")
    
        const unSubscribe = messageRef.onSnapshot((querySnap) => {
          const allmsg = querySnap.docs.map(docSanp => {
            const data = docSanp.data()
            if (data.createdAt) {
              return {
                ...docSanp.data(),
                createdAt: docSanp.data().createdAt.toDate()
              }
            } else {
              return {
                ...docSanp.data(),
                createdAt: new Date()
              }
            }
    
          })
          setMessages(allmsg)
        })
    
    
        return () => {
          unSubscribe()
        }
    
    
      }, [])

  const renderBubble = (props) => {
 
    return (
      <Bubble
        {...props}
        wrapperStyle={{
          right: {
            backgroundColor: COLORS.green2,
            marginBottom: responsiveHeight(1),
          },
          left: {
            marginBottom: responsiveHeight(1),
          },

        }}
        textStyle={{
          right: {
            color: COLORS.white,
          },
        }}
        timeTextStyle={{
          left: {
            color: COLORS.white,
            fontWeight: '600',
          },
          right: {
            color: COLORS.white,
            fontWeight: '600',
          },
        }}
      />
    );
  };
  return (

    <Wrapper>
    <Header>
      <Left>
        <IconBtn icon={'arrowleft'} size={responsiveFontSize(3.5)}
          onPress={() => navigation.goBack()}
        />
        <HeaderTitle>ChatGpt</HeaderTitle>
      </Left>
      </Header>
    
      <GiftedChat
       alwaysShowSend
      messages={messages}
      onSend={messages => getAnswer(messages)}
      renderBubble={renderBubble}
      user={{
        _id: `${user.id}`,
      }}
      renderInputToolbar={(props) => {
        return (<InputToolbar {...props}
          containerStyle={{
            borderWidth: 1,
            backgroundColor: config.backgroundColorSearch,
            borderTopWidth: 1,
            borderTopColor: '#000',
            borderColor: '#000',
            borderRadius: responsiveWidth(4),
          }}
          textInputStyle={{ color: config.defaultFontColor }}
        />
        )
      }}
      renderSend={props => {
        return (
          <View
            style={{ flexDirection: 'row', alignItems: 'center', height: 50 }}>
           
   
            <Send {...props} containerStyle={{ justifyContent: 'center' }}>
              <FontAwesome style={{ marginRight: responsiveWidth(2.7) }} name="send" size={responsiveFontSize(3.4)} color={config.defaultFontColor} />
            </Send>

           
          </View>
        );
      }}
    />
      
      <Loader visible={isloading} />
      </Wrapper>
    
  )
}

export default ChatGpt

const styles = StyleSheet.create({
    container:{
        backgroundColor:config.backgroundColor,
        flex:1,
    }
})