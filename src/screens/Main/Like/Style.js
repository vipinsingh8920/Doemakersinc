import { StyleSheet } from "react-native";
import { responsiveFontSize, responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";
import config from "../../../config";
import COLORS from "../../../components/Color";


export const commentStyle=StyleSheet.create({
   body:{
    flexGrow:1,
   },commentMessage:{
      flexDirection:'row',
      width:responsiveWidth(96),
      justifyContent:'space-between',
   },UserName:{
     flexDirection:'column',
     width:responsiveWidth(60),
   },nametitle:{
      fontSize:responsiveFontSize(1.5),
      fontWeight:'700',
      color:config.defaultFontColor,
      paddingBottom:responsiveFontSize(0.4),
   },commentMessageText:{
      fontSize:responsiveFontSize(1.8),
      fontWeight:'400',
      color:config.defaultFontColor,
      paddingBottom:responsiveFontSize(0.6),
   },commentReply:{
      fontSize:responsiveFontSize(1.3),
      fontWeight:'500',
      color:config.defaultFontColor
   },commentLike:{
      justifyContent:'center',
      alignItems:'center',
      height:responsiveHeight(3.4),
      width:responsiveWidth(15),
      borderRadius:responsiveFontSize(0.5),
      backgroundColor:COLORS.green2
   },commentLikeCount:{
      paddingTop:responsiveFontSize(0.3),
      fontSize:responsiveFontSize(1.7),
      fontWeight:'500',
      color:config.defaultFontColor,
   },commentBox:{
      justifyContent:'space-around',
      alignItems:'center',
      flexDirection:'row',
      width:responsiveWidth(100),
      padding:responsiveWidth(2),
   },
   deleteComment:{
     flexDirection:'row' ,
     alignItems:'center'
   },
   trash:{
      marginLeft:responsiveWidth(2),
      marginBottom:responsiveHeight(0.2)
   },
   commentInput:{
    borderRadius:responsiveFontSize(1),  
    padding:responsiveHeight(2),
    width:responsiveWidth(71),
    color:'gray',
    backgroundColor:'white',
},
sendButton:{
   padding:responsiveFontSize(1)
},avatar:{
   paddingRight:responsiveFontSize(1)
},separator:{
   marginTop:responsiveHeight(1.5),
}
})