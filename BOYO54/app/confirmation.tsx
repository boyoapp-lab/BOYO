import { View, Text, StyleSheet } from "react-native";


export default function Confirmation(){

return(

<View style={styles.container}>

<Text style={styles.title}>
✅ Confirmation BOYO
</Text>


<Text>
Votre opération est confirmée.
</Text>

</View>

);

}



const styles = StyleSheet.create({

container:{
flex:1,
justifyContent:"center",
alignItems:"center"
},

title:{
fontSize:25,
fontWeight:"bold"
}

});