import { View, Text, StyleSheet } from "react-native";

export default function Voyage() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        ✈️ PAGE JE VOYAGE BOYO
      </Text>

      <Text>
        La navigation fonctionne !
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 25,
    fontWeight: "bold",
  },

});