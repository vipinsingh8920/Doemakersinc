import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Header, HeaderTitle, IconBtn, Left, Wrapper } from '../../components/utils'
import { responsiveFontSize } from 'react-native-responsive-dimensions'

const TermOfService = ({navigation}) => {
  return (
    <Wrapper>
        <Header>
            <Left>
            <IconBtn icon={'arrowleft'} size={responsiveFontSize(3.5)}
							onPress={() => navigation.goBack()} 
						/>
            </Left>
            <HeaderTitle>Term of service</HeaderTitle>
        </Header>
    </Wrapper>
  )
}

export default TermOfService

const styles = StyleSheet.create({})