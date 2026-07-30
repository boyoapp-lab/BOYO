import { View, Text, StyleSheet } from "react-native";


export default function Admin(){

return(

<View style={styles.container}>

<Text style={styles.title}>
🛡️ ADMIN BOYO
</Text>


<Text>
Tableau de gestion BOYO.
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