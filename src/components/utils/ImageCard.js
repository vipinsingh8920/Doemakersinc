import React from 'react';
import {
    Image,View
} from 'react-native';
import config from '../../config';


export default ImageCard = (props) => {

    const defaultImageStyle = {
        resizeMode: 'contain', 
        borderRadius: config.defaultBorderRadius
    };
    
    if(props.imageWidth) {
        defaultImageStyle.width = props.imageWidth;
        defaultImageStyle.height = props.imageWidth;
    }

    if(props.imageHeight) {
        defaultImageStyle.height = props.imageHeight;
    }
    
    const defaultCardStyle = {
        alignItems: 'center',
        justifyContent: 'center'
    };

    if(props.margin !== undefined) {
        defaultCardStyle.margin = props.margin;
    }

    if(props.padding !== undefined) {
        defaultCardStyle.padding = props.padding;
    }

    return (
        <View style={{flexDirection:'column'}}>
        <Card onPress={() => props.onPress()} style={[defaultCardStyle, props.cardStyle,{backgroundColor:'#FFE7E6'}]}>
			<Image source={props.source} style={[defaultImageStyle, props.imageStyle]} />
		</Card>
        <CardContent>
					<View>
						<Sm>{props.title}</Sm>
					</View>
				</CardContent>
        </View>

    );
    
}