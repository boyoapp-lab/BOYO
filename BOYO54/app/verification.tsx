import { View, Text, StyleSheet, Pressable } from "react-native";
import { router } from "expo-router";

export default function Verification() {

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        🪪 IDENTITÉ VÉRIFIÉE BOYO
      </Text>


      <View style={styles.card}>

        <Text style={styles.info}>
          👤 Nom : Non renseigné
        </Text>


        <Text style={styles.info}>
          🌍 Pays : Non renseigné
        </Text>


        <Text style={styles.info}>
          📅 Date de naissance : Non renseignée
        </Text>


        <Text style={styles.info}>
          📄 Document d'identité : Aucun document
        </Text>


        <Text style={styles.status}>
          🟡 Statut : En attente de vérification
        </Text>


        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>
            📄 AJOUTER UN DOCUMENT
          </Text>
        </Pressable>


        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>
            ✅ ENVOYER POUR VÉRIFICATION
          </Text>
        </Pressable>


      </View>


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
    fontSize:26,
    fontWeight:"bold",
    textAlign:"center",
    marginBottom:30,
  },


  card:{
    width:"90%",
    padding:20,
    borderWidth:1,
    borderColor:"#ddd",
    borderRadius:15,
  },


  info:{
    fontSize:17,
    marginBottom:12,
  },


  status:{
    fontSize:18,
    marginVertical:15,
  },


  button:{
    backgroundColor:"#000",
    padding:15,
    borderRadius:10,
    marginTop:10,
  },


  home:{
    width:"90%",
    backgroundColor:"#444",
    padding:15,
    borderRadius:10,
    marginTop:20,
  },


  buttonText:{
    color:"#fff",
    textAlign:"center",
    fontWeight:"bold",
  },

});