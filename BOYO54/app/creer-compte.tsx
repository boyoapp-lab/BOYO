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
  registerUser
} from "../services/auth";

import {
  addUser
} from "../services/database";

import {
  router
} from "expo-router";



export default function CreerCompte(){


  const [nom,setNom] = useState("");

  const [email,setEmail] = useState("");

  const [telephone,setTelephone] = useState("");

  const [password,setPassword] = useState("");





  async function handleRegister(){


    try{


      const user = await registerUser(
        email,
        password
      );



      await addUser({

        uid:user.uid,

        nom,

        email,

        telephone,

        identiteVerifiee:false,

        noteMoyenne:0,

        nombreVoyages:0,

        nombreExpeditions:0,

        niveau:"Nouveau membre",

        dateCreation:
        new Date().toISOString()

      });





      Alert.alert(
        "BOYO",
        "Compte créé avec succès"
      );


      router.replace("/connexion");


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
        📝 Créer un compte BOYO
      </Text>



      <TextInput
        style={styles.input}
        placeholder="Nom complet"
        placeholderTextColor="#64748B"
        value={nom}
        onChangeText={setNom}
      />



      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#64748B"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />



      <TextInput
        style={styles.input}
        placeholder="Téléphone"
        placeholderTextColor="#64748B"
        value={telephone}
        onChangeText={setTelephone}
        keyboardType="phone-pad"
      />



      <TextInput
        style={styles.input}
        placeholder="Mot de passe"
        placeholderTextColor="#64748B"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />




      <Pressable
        style={styles.button}
        onPress={handleRegister}
      >

        <Text style={styles.buttonText}>
          Créer mon compte BOYO
        </Text>

      </Pressable>



    </View>

  );

}





const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:"#F5FAFF",
    padding:20,
    justifyContent:"center"
  },


  title:{
    fontSize:26,
    fontWeight:"900",
    color:"#0F172A",
    textAlign:"center",
    marginBottom:30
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
    fontWeight:"bold",
    textAlign:"center",
    fontSize:16
  }

});