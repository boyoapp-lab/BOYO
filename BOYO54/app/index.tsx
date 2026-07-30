import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🚀 BOYO</Text>

      <Text style={styles.title}>
        VOYAGEZ. GAGNEZ.
      </Text>

      <Text style={styles.title}>
        EXPÉDIEZ EN CONFIANCE.
      </Text>

      <Text style={styles.subtitle}>
        La plateforme intelligente de partage de kilos voyageurs.
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => router.push("/connexion")}
      >
        <Text style={styles.buttonText}>
          🔐 CONNEXION
        </Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => router.push("/creer-compte")}
      >
        <Text style={styles.buttonText}>
          📝 INSCRIPTION
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#081120",
    padding: 25,
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    fontSize: 50,
    fontWeight: "900",
    color: "#D4AF37",
    marginBottom: 30,
  },

  title: {
    fontSize: 26,
    fontWeight: "900",
    color: "#FFFFFF",
    textAlign: "center",
  },

  subtitle: {
    color: "#CBD5E1",
    textAlign: "center",
    marginVertical: 25,
    fontSize: 16,
  },

  button: {
    width: "100%",
    backgroundColor: "#0EA5E9",
    padding: 17,
    borderRadius: 15,
    marginTop: 15,
  },

  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "bold",
  },
});