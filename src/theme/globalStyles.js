import { StyleSheet } from "react-native";
import { Colors } from "./Colors";

export const globalStyles=StyleSheet.create({
    container:{
        flexGrow:1,
        justifyContent:'center',
        alignItems:'center',
    },
    logo:{
       width:150,
       height:150,
    },
    input: {
        width: "80%",
        height: 50,
        borderWidth: 0.5,
        borderColor: Colors.primary,
        borderRadius:20,
        paddingHorizontal:15,
        marginVertical:10,
        color:Colors.black
      },
    primaryButton:{
        width:'80%',
        marginTop:20,
        alignItems:'center',
        justifyContent:'center',
        backgroundColor:Colors.primary,
        padding:10,
        borderRadius:20,
        height:50,
    },
    btnText:{
      color:Colors.white,
      fontWeight:'bold',
      fontSize:20,  
    }  
})