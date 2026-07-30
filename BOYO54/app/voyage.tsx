import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
  StyleSheet
} from "react-native";

import {
  creerVoyage
} from "../services/voyages";

import {
  auth
} from "../services/firebaseConfig";



export default function Voyage(){


  const [depart,setDepart] = useState("");

  const [destination,setDestination] = useState("");

  const [date,setDate] = useState("");

  const [kilos,setKilos] = useState("");

  const [prix,setPrix] = useState("");





  async function publierVoyage(){


    try{


      const user = auth.currentUser;



      if(!user){

        Alert.alert(
          "BOYO",
          "Veuillez vous connecter"
        );

        return;

      }




      await creerVoyage({

        userId:user.uid,

        depart,

        destination,

        date,

        kilosDisponibles:Number(kilos),

        prixKilo:Number(prix),

        statut:"Disponible"

      });





      Alert.alert(
        "BOYO",
        "Trajet publié avec succès"
      );



      setDepart("");
      setDestination("");
      setDate("");
      setKilos("");
      setPrix("");



    }

    catch(error:any){


      Alert.alert(
        "Erreur",
        error.message
      );


    }


  }






  return (

    <View style={styles.container}>


      <Text style={styles.title}>
        ✈️ PUBLIER UN VOYAGE
      </Text>



      <TextInput
        style={styles.input}
        placeholder="Ville de départ"
        placeholderTextColor="#64748B"
        value={depart}
        onChangeText={setDepart}
      />



      <TextInput
        style={styles.input}
        placeholder="Destination"
        placeholderTextColor="#64748B"
        value={destination}
        onChangeText={setDestination}
      />



      <TextInput
        style={styles.input}
        placeholder="Date du voyage"
        placeholderTextColor="#64748B"
        value={date}
        onChangeText={setDate}
      />



      <TextInput
        style={styles.input}
        placeholder="Kilos disponibles"
        placeholderTextColor="#64748B"
        keyboardType="numeric"
        value={kilos}
        onChangeText={setKilos}
      />



      <TextInput
        style={styles.input}
        placeholder="Prix par kilo (€)"
        placeholderTextColor="#64748B"
        keyboardType="numeric"
        value={prix}
        onChangeText={setPrix}
      />





      <Pressable
        style={styles.button}
        onPress={publierVoyage}
      >

        <Text style={styles.buttonText}>
          Publier mon trajet
        </Text>

      </Pressable>



    </View>

  );

}





const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:"#F5FAFF",
    padding:20
  },


  title:{
    fontSize:26,
    fontWeight:"900",
    color:"#0F172A",
    textAlign:"center",
    marginTop:40,
    marginBottom:25
  },


  input:{
    backgroundColor:"#FFFFFF",
    color:"#0F172A",
    borderWidth:1,
    borderColor:"#CBD5E1",
    borderRadius:10,
    padding:14,
    marginBottom:15,
    fontSize:16
  },


  button:{
    backgroundColor:"#0EA5E9",
    padding:16,
    borderRadius:12,
    marginTop:10
  },


  buttonText:{
    color:"#FFFFFF",
    fontSize:16,
    fontWeight:"bold",
    textAlign:"center"
  }


});