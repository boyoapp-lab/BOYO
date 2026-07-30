import { View, Text, StyleSheet, Pressable } from "react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export default function Dashboard() {

  const [typeCompte, setTypeCompte] = useState("");

  useEffect(() => {

    const chargerType = async () => {

      const type = await AsyncStorage.getItem("typeCompte");

      if (type) {
        setTypeCompte(type);
      }

    };

    chargerType();

  }, []);


  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        🏠 TABLEAU DE BORD BOYO
      </Text>


      <Text style={styles.welcome}>
        Bonjour 👋
      </Text>


      <Text style={styles.profile}>
        Profil : {typeCompte || "Non choisi"}
      </Text>



      <Pressable
        style={styles.button}
        onPress={() => router.push("/voyage")}
      >
        <Text style={styles.buttonText}>
          ✈️ PUBLIER UN TRAJET
        </Text>
      </Pressable>



      <Pressable
        style={styles.button}
        onPress={() => router.push("/trajets")}
      >
        <Text style={styles.buttonText}>
          🔎 TROUVER UN TRAJET
        </Text>
      </Pressable>



      <Pressable
        style={styles.button}
        onPress={() => router.push("/reservations")}
      >
        <Text style={styles.buttonText}>
          📋 MES RÉSERVATIONS
        </Text>
      </Pressable>



      <Pressable
        style={styles.button}
        onPress={() => router.push("/portefeuille")}
      >
        <Text style={styles.buttonText}>
          💰 PORTEFEUILLE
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
    fontSize:26,
    fontWeight:"bold",
    marginBottom:25,
  },


  welcome:{
    fontSize:20,
    marginBottom:10,
  },


  profile:{
    fontSize:18,
    marginBottom:30,
  },


  button:{
    width:"90%",
    backgroundColor:"#000",
    padding:15,
    borderRadius:10,
    marginBottom:12,
  },


  buttonText:{
    color:"#fff",
    textAlign:"center",
    fontWeight:"bold",
  },

});