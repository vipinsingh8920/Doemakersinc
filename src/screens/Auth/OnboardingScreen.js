import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';

import Onboarding from 'react-native-onboarding-swiper';
import COLORS from '../../components/Color';

const Dots = ({ selected }) => {
    let backgroundColor;

    backgroundColor = selected ? 'rgba(0, 0, 0, 0.8)' : 'rgba(0, 0, 0, 0.3)';

    return (
        <View
            style={{
                width: 6,
                height: 6,
                marginHorizontal: 3,
                backgroundColor
            }}
        />
    );
}

const Skip = ({ ...props }) => (
    <TouchableOpacity
        style={{ marginHorizontal: 10 }}
        {...props}
    >
        <Text style={{ fontSize: 16,color:COLORS.appLogoGray }}>Skip</Text>
    </TouchableOpacity>
);

const Next = ({ ...props }) => (
    <TouchableOpacity
        style={{ marginHorizontal: 10 }}
        {...props}
    >
        <Text style={{ fontSize: 16,color:COLORS.appLogoGray }}>Next</Text>
    </TouchableOpacity>
);

const Done = ({ ...props }) => (
    <TouchableOpacity
        style={{ marginHorizontal: 10 }}
        {...props}
    >
        <Text style={{ fontSize: 16,color:COLORS.appLogoGray }}>Done</Text>
    </TouchableOpacity>
);

const OnboardingScreen = ({ navigation }) => {
    return (
        <Onboarding
            SkipButtonComponent={Skip}
            NextButtonComponent={Next}
            DoneButtonComponent={Done}
            DotComponent={Dots}
            onSkip={() => navigation.replace("Login")}
            onDone={() => navigation.navigate("Login")}
            pages={[
                {
                    backgroundColor: '#ADD8E6',
                    image: <Image source={require('../../assets/healthy.png')} style={{ width: Dimensions.get('screen').width - 200, height: Dimensions.get('screen').width - 200, resizeMode: 'contain' }} />,
                    title: 'Order For Food',
                    subtitle: 'A New Way To Connect With The World Of Food',
                },
                {
                    backgroundColor: '#fdeb93',
                    image: <Image source={require('../../assets/delivery.png')} style={{ width: Dimensions.get('screen').width - 100, height: Dimensions.get('screen').width - 100, resizeMode: 'contain' }} />,
                    title: '30 minutes Delivery',
                    subtitle: 'Share Your Thoughts With Food Lovers Like You',
                },
                {
                    backgroundColor: '#e9bcbe',
                    image: <Image source={require('../../assets/safe.png')} style={{ width: Dimensions.get('screen').width - 100, height: Dimensions.get('screen').width - 100, resizeMode: 'contain' }} />,
                    title: 'Safely Cooking',
                    subtitle: "Let The Spot Light Capture You",
                },
            ]}
        />
    );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
});
