import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Header, HeaderTitle, IconBtn, Left, Wrapper } from '../../components/utils'
import { responsiveFontSize } from 'react-native-responsive-dimensions'

const PrivacyPolicy = ({navigation}) => {
  return (
    <Wrapper>
    <Header>
        <Left>
        <IconBtn icon={'arrowleft'} size={responsiveFontSize(3.5)}
                        onPress={() => navigation.goBack()} 
                    />
        </Left>
        <HeaderTitle>Privacy Policy</HeaderTitle>
    </Header>
</Wrapper>
  )
}

export default PrivacyPolicy

const styles = StyleSheet.create({})