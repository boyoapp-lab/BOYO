import { View, Text, StyleSheet } from "react-native";

export default function Expedition(){

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        📦 J'EXPÉDIE
      </Text>

      <Text>
        Crée ta demande d'expédition BOYO.
      </Text>

    </View>

  );

}


const styles = StyleSheet.create({

container:{
 flex:1,
 justifyContent:"center",
 alignItems:"center",
 backgroundColor:"#fff"
},

title:{
 fontSize:28,
 fontWeight:"bold"
}

});