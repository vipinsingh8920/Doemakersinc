import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import DeviceInfo from 'react-native-device-info'

const AppUpdate = () => {
  return (
    <View>
      <Text>AppUpdate {DeviceInfo.getVersion()}</Text>
    </View>
  )
}

export default AppUpdate

const styles = StyleSheet.create({})