import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        BOYO TEST 54
      </Text>

      <Text style={styles.subtitle}>
        Projet Expo Go SDK 54 connecté.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333333",
  },

  subtitle: {
    fontSize: 16,
    color: "#666666",
    marginTop: 10,
  },
});