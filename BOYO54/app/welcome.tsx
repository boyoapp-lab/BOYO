import { View, Text, StyleSheet, Pressable } from "react-native";
import { router } from "expo-router";

export default function Welcome() {

  return (

    <View style={styles.container}>


      <Text style={styles.logo}>
        BOYO
      </Text>


      <Text style={styles.title}>
        👋 Bienvenue sur BOYO
      </Text>


      <Text style={styles.subtitle}>
        ✈️ Voyagez{"\n"}
        📦 Expédiez{"\n"}
        🌍 Connectez le monde
      </Text>



      <Pressable
        style={styles.button}
        onPress={() => router.push("/connexion")}
      >

        <Text style={styles.buttonText}>
          🔐 SE CONNECTER
        </Text>

      </Pressable>



      <Pressable
        style={styles.button}
        onPress={() => router.push("/inscription")}
      >

        <Text style={styles.buttonText}>
          ✨ CRÉER UN COMPTE
        </Text>

      </Pressable>


    </View>

  );

}


const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    padding:20,
    backgroundColor:"#fff",
  },


  logo:{
    fontSize:50,
    fontWeight:"bold",
    marginBottom:30,
  },


  title:{
    fontSize:26,
    fontWeight:"bold",
    textAlign:"center",
    marginBottom:20,
  },


  subtitle:{
    fontSize:20,
    textAlign:"center",
    marginBottom:40,
    lineHeight:35,
  },


  button:{
    width:"90%",
    backgroundColor:"#000",
    padding:15,
    borderRadius:12,
    marginBottom:15,
  },


  buttonText:{
    color:"#fff",
    textAlign:"center",
    fontWeight:"bold",
    fontSize:17,
  },

});