import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { useState } from "react";

export default function Voyage() {

  const [depart, setDepart] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [kilos, setKilos] = useState("");
  const [prix, setPrix] = useState("");

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        ✈️ BOYO - Je voyage
      </Text>

      <Text style={styles.subtitle}>
        Propose tes kilos disponibles aux voyageurs
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Ville de départ"
        value={depart}
        onChangeText={setDepart}
      />

      <TextInput
        style={styles.input}
        placeholder="Destination"
        value={destination}
        onChangeText={setDestination}
      />

      <TextInput
        style={styles.input}
        placeholder="Date du voyage"
        value={date}
        onChangeText={setDate}
      />

      <TextInput
        style={styles.input}
        placeholder="Nombre de kilos disponibles"
        keyboardType="numeric"
        value={kilos}
        onChangeText={setKilos}
      />

      <TextInput
        style={styles.input}
        placeholder="Prix par kilo (€)"
        keyboardType="numeric"
        value={prix}
        onChangeText={setPrix}
      />

      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>
          Publier mon trajet 🚀
        </Text>
      </Pressable>

    </View>
  );
}


const styles = StyleSheet.create({

  container:{
    flex:1,
    padding:20,
    justifyContent:"center",
    backgroundColor:"#ffffff"
  },

  title:{
    fontSize:26,
    fontWeight:"bold",
    textAlign:"center",
    marginBottom:10
  },

  subtitle:{
    textAlign:"center",
    marginBottom:20
  },

  input:{
    borderWidth:1,
    borderColor:"#ccc",
    borderRadius:10,
    padding:12,
    marginBottom:12
  },

  button:{
    backgroundColor:"#000",
    padding:15,
    borderRadius:10,
    marginTop:10
  },

  buttonText:{
    color:"#fff",
    textAlign:"center",
    fontWeight:"bold"
  }

});