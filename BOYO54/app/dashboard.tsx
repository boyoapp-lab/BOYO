import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function Dashboard() {
  const [menuVisible, setMenuVisible] = useState(false);

  const ouvrir = (page: string) => {
    setMenuVisible(false);
    router.push(page as any);
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.menuButton}
        onPress={() => setMenuVisible(true)}
      >
        <Text style={styles.menuText}>☰</Text>
      </Pressable>

      <Text style={styles.logo}>🚀 BOYO</Text>

      <Text style={styles.welcome}>
        Bienvenue sur votre espace BOYO !
      </Text>

      <Text style={styles.subtitle}>
        Gérez vos voyages, expéditions et réservations.
      </Text>

      {menuVisible && (
        <View style={styles.menu}>
          <Pressable onPress={() => setMenuVisible(false)}>
            <Text style={styles.close}>✕ Fermer</Text>
          </Pressable>

          <Pressable
            style={styles.item}
            onPress={() => ouvrir("/voyage")}
          >
            <Text style={styles.itemText}>✈️ Je voyage</Text>
          </Pressable>

          <Pressable
            style={styles.item}
            onPress={() => ouvrir("/expedition")}
          >
            <Text style={styles.itemText}>📦 J'expédie</Text>
          </Pressable>

          <Pressable
            style={styles.item}
            onPress={() => ouvrir("/trajets")}
          >
            <Text style={styles.itemText}>🛣️ Mes trajets</Text>
          </Pressable>

          <Pressable
            style={styles.item}
            onPress={() => ouvrir("/reservations")}
          >
            <Text style={styles.itemText}>📋 Réservations</Text>
          </Pressable>

          <Pressable
            style={styles.item}
            onPress={() => ouvrir("/paiement")}
          >
            <Text style={styles.itemText}>💳 Paiement</Text>
          </Pressable>

          <Pressable
            style={styles.item}
            onPress={() => ouvrir("/messages")}
          >
            <Text style={styles.itemText}>💬 Messages</Text>
          </Pressable>

          <Pressable
            style={styles.item}
            onPress={() => ouvrir("/notifications")}
          >
            <Text style={styles.itemText}>🔔 Notifications</Text>
          </Pressable>

          <Pressable
            style={styles.item}
            onPress={() => ouvrir("/profil")}
          >
            <Text style={styles.itemText}>👤 Mon profil</Text>
          </Pressable>

          <Pressable
            style={styles.item}
            onPress={() => router.replace("/")}
          >
            <Text style={styles.itemText}>🚪 Déconnexion</Text>
          </Pressable>
        </View>
      )}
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

  menuButton: {
    position: "absolute",
    top: 50,
    right: 25,
    backgroundColor: "#D4AF37",
    width: 55,
    height: 55,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },

  menuText: {
    fontSize: 30,
    color: "#081120",
    fontWeight: "bold",
  },

  logo: {
    fontSize: 50,
    fontWeight: "900",
    color: "#D4AF37",
    marginBottom: 25,
  },

  welcome: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
  },

  subtitle: {
    color: "#CBD5E1",
    textAlign: "center",
    marginTop: 15,
    fontSize: 16,
  },

  menu: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#081120",
    padding: 30,
    paddingTop: 70,
  },

  close: {
    color: "#D4AF37",
    fontSize: 18,
    marginBottom: 30,
  },

  item: {
    backgroundColor: "#0EA5E9",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },

  itemText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },
});