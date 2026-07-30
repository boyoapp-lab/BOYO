import { View, Text, StyleSheet, Pressable, TextInput } from "react-native";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";


export default function Evaluations() {

  const [note, setNote] = useState(5);
  const [commentaire, setCommentaire] = useState("");



  const enregistrerEvaluation = async () => {


    const evaluation = {

      id: Date.now(),

      note: note,

      commentaire: commentaire,

      date: new Date().toLocaleDateString(),

    };



    const anciennes =
      await AsyncStorage.getItem("evaluations");



    let evaluations = [];



    if (anciennes) {

      evaluations = JSON.parse(anciennes);

    }



    evaluations.push(evaluation);



    await AsyncStorage.setItem(
      "evaluations",
      JSON.stringify(evaluations)
    );



    router.push("/profil");

  };



  return (

    <View style={styles.container}>


      <Text style={styles.title}>
        ⭐ ÉVALUER UN UTILISATEUR BOYO
      </Text>



      <Text style={styles.label}>
        Votre note
      </Text>



      <View style={styles.stars}>


        {[1,2,3,4,5].map((item)=>(

          <Pressable
            key={item}
            onPress={()=>setNote(item)}
          >

            <Text style={styles.star}>
              {item <= note ? "⭐" : "☆"}
            </Text>

          </Pressable>

        ))}


      </View>



      <TextInput

        style={styles.input}

        placeholder="Votre commentaire..."

        value={commentaire}

        onChangeText={setCommentaire}

      />



      <Pressable

        style={styles.button}

        onPress={enregistrerEvaluation}

      >

        <Text style={styles.buttonText}>
          ✅ ENREGISTRER L'ÉVALUATION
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
    fontSize:24,
    fontWeight:"bold",
    marginBottom:30,
    textAlign:"center",
  },


  label:{
    fontSize:18,
    marginBottom:15,
  },


  stars:{
    flexDirection:"row",
    marginBottom:30,
  },


  star:{
    fontSize:35,
    marginHorizontal:5,
  },


  input:{
    width:"90%",
    borderWidth:1,
    borderColor:"#ccc",
    borderRadius:10,
    padding:15,
    marginBottom:20,
  },


  button:{
    width:"90%",
    backgroundColor:"#000",
    padding:15,
    borderRadius:10,
  },


  buttonText:{
    color:"#fff",
    textAlign:"center",
    fontWeight:"bold",
  },

});