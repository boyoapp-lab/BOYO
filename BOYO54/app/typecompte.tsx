import { View, Text, StyleSheet, Pressable } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";


export default function TypeCompte() {


  const choisirType = async (type:string) => {

    await AsyncStorage.setItem(
      "typeCompte",
      type
    );


router.push("/dashboard");

  };


  return (

    <View style={styles.container}>


      <Text style={styles.title}>
        👥 TYPE DE COMPTE BOYO
      </Text>


      <Text style={styles.subtitle}>
        Choisissez votre activité
      </Text>



      <Pressable
        style={styles.button}
        onPress={() => choisirType("Voyageur")}
      >

        <Text style={styles.buttonText}>
          ✈️ JE SUIS VOYAGEUR
        </Text>

      </Pressable>



      <Pressable
        style={styles.button}
        onPress={() => choisirType("Expéditeur")}
      >

        <Text style={styles.buttonText}>
          📦 JE SUIS EXPÉDITEUR
        </Text>

      </Pressable>



      <Pressable
        style={styles.home}
        onPress={() => router.push("/")}
      >

        <Text style={styles.buttonText}>
          🏠 RETOUR ACCUEIL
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


  title:{
    fontSize:28,
    fontWeight:"bold",
    textAlign:"center",
    marginBottom:20,
  },


  subtitle:{
    fontSize:18,
    marginBottom:30,
  },


  button:{
    width:"90%",
    backgroundColor:"#000",
    padding:15,
    borderRadius:10,
    marginBottom:15,
  },


  home:{
    width:"90%",
    backgroundColor:"#444",
    padding:15,
    borderRadius:10,
  },


  buttonText:{
    color:"#fff",
    textAlign:"center",
    fontWeight:"bold",
  },


});