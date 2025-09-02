import React from 'react';
import {View} from 'react-native';
import { responsiveHeight } from 'react-native-responsive-dimensions';
import config from '../../config';

export default Separator = (props) => <View style={{borderTopWidth: responsiveHeight(0.2), borderTopColor: props.color || config.defaultFontColor,marginTop:responsiveHeight(1.5)}}></View>