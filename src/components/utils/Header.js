import { View } from "react-native"
import React from 'react';
import { responsiveHeight } from "react-native-responsive-dimensions";

const Header = (props) => {

    const {style} = props;
    const defaultStyle = {
        flexDirection: 'row',
        marginBottom: responsiveHeight(1.5)
    };

    return (
        <View style={[defaultStyle, style]}>
            {props.children}
        </View>
    );
}
export default Header;