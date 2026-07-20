import { View, Text, StyleSheet, Pressable } from "react-native";
import { router } from "expo-router";

export default function HomeScreen() {
  return (
    <View style={styles.container}>

      <Text style={styles.logo}>
        BOYO
      </Text>

      <Text style={styles.title}>
        Voyagez.{"\n"}
        Gagnez.{"\n"}
        Expédiez en toute confiance.
      </Text>

      <Pressable 
  style={styles.button}
  onPress={() => router.push("/voyage")}
>
  <Pressable
  style={styles.button}
  onPress={() => {
    console.log("Clic JE VOYAGE");
    router.push("/voyage");
  }}
>
  <Text style={styles.buttonText}>
    JE VOYAGE
  </Text>
</Pressable>

      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>
          J'EXPÉDIE
        </Text>
      </Pressable>

      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>
          VOIR LES TRAJETS
        </Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },

  logo: {
    fontSize: 50,
    fontWeight: "bold",
    marginBottom: 30,
  },

  title: {
    fontSize: 22,
    textAlign: "center",
    marginBottom: 40,
  },

  button: {
    width: "90%",
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
    backgroundColor: "#000",
  },

  buttonText: {
    color: "white",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
});