import React from 'react';
import { View } from "react-native";
import {responsiveWidth } from "react-native-responsive-dimensions";

export default Container = (props) => {
    
    const {style} = props;
    const defaultStyle = {
        paddingHorizontal:responsiveWidth(2)
    };

    return (
        <View style={[defaultStyle, style]}>
            {props.children}
        </View>
    );
}