import { SafeAreaView, View} from "react-native"
import React from 'react';
import { StatusBar } from 'react-native';
import config from '../../config';
import { responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";

 const Wrapper = (props) => {
    
    const {style} = props;
    const defaultStyle = {
        backgroundColor: config.backgroundColor,
        flex: 1,
        paddingTop: responsiveHeight(0.8)
    };


    return (
            <SafeAreaView {...props} style={[defaultStyle, style]}>
               <StatusBar color={config.primaryColor} backgroundColor={config.backgroundColor} barStyle={config.layoutMode == 'dark' ? 'light-content' : 'dark-content'} />
                <View style={{flex: 1,marginHorizontal:responsiveWidth(2)}}>
                    {props.children}
                </View>
                {props.footer}
            </SafeAreaView>
    );
}
export default Wrapper;