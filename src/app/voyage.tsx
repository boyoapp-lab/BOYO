
import { View, Text, StyleSheet } from "react-native";

export default function VoyageScreen() {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        ✈️ BOYO - Je voyage
      </Text>

      <Text style={styles.text}>
        Crée ton trajet et propose tes kilos disponibles.
      </Text>

      <Text style={styles.field}>
        Ville de départ
      </Text>

      <Text style={styles.field}>
        Destination
      </Text>

      <Text style={styles.field}>
        Date du voyage
      </Text>

      <Text style={styles.field}>
        Kilos disponibles
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    padding:30,
    justifyContent:"center",
  },

  title:{
    fontSize:28,
    fontWeight:"bold",
    marginBottom:30,
  },

  text:{
    fontSize:18,
    marginBottom:30,
  },

  field:{
    borderWidth:1,
    padding:15,
    marginBottom:15,
    borderRadius:10,
  }
});