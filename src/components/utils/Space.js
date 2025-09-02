import React from 'react';
import {View} from 'react-native';
import { responsiveHeight } from 'react-native-responsive-dimensions';

export default Space = (props) => <View style={{height: props.height || responsiveHeight(1.7)}}></View>