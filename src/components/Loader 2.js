import { View, StyleSheet } from 'react-native'
import React from 'react'
import LottieView from 'lottie-react-native';

const Loader = () => {
    return (
        <View style={styles.container}>
                    <LottieView source={require('../assets/no-internet-connection.json')} autoPlay loop />
        </View>
     );
}

export default Loader

const styles = StyleSheet.create({
    container: {
      backgroundColor: 'rgba(0, 0, 0, 0.3)',
      flex: 1,
      padding: 20,
      justifyContent: 'center',
    }
  });