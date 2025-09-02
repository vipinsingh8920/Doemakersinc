import { ActivityIndicator, Modal, View } from 'react-native'
import React from 'react'
import { globalStyles } from '../theme/globalStyles'
import { Colors } from '../theme/Colors'

const Loader = ({visible}) => {
  return (
    <Modal visible={visible} transparent>
    <View style={globalStyles.container}>
     <ActivityIndicator size={"large"} color={Colors.primary} />
    </View>
    </Modal>
  )
}

export default Loader

