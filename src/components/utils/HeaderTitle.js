import React from 'react';
import {Text} from 'react-native';
import config from '../../config';
import { responsiveFontSize,responsiveWidth } from 'react-native-responsive-dimensions';

export default HeaderTitle = (props) => {
    
    const {style} = props;
    const defaultStyle = {
        fontFamily: props.bold ? config.headingFont : config.defaultFont,
        fontSize: config.defaultFontSize,
        marginBottom: props.nomargin === true ? 0 : 3,
        color: config.defaultFontColor,
        fontWeight:'800',
        marginLeft:responsiveWidth(7),
        fontSize:responsiveFontSize(2.5) 
    };

    return (
        <Text style={[defaultStyle, style]}>{props.children}</Text>
    );
}