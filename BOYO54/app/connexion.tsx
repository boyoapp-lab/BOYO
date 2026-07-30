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
  loginUser
} from "../services/auth";

import {
  router
} from "expo-router";



export default function Connexion(){


  const [email,setEmail] = useState("");

  const [password,setPassword] = useState("");





  async function handleLogin(){


    try{


      const user = await loginUser(
        email,
        password
      );



      Alert.alert(
        "BOYO",
        "Connexion réussie !"
      );



      router.replace("/dashboard");



    }

    catch(error:any){


      Alert.alert(
        "Erreur connexion",
        error.message
      );


    }


  }





  return (

    <View style={styles.container}>


      <Text style={styles.title}>
        🔐 Connexion BOYO
      </Text>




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

        placeholder="Mot de passe"

        placeholderTextColor="#64748B"

        value={password}

        onChangeText={setPassword}

        secureTextEntry

      />





      <Pressable

        style={styles.button}

        onPress={handleLogin}

      >

        <Text style={styles.buttonText}>
          Se connecter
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
    fontSize:28,
    fontWeight:"900",
    color:"#0F172A",
    textAlign:"center",
    marginBottom:35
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