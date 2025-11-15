import React, { useContext } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { useNavigation } from "@react-navigation/native";

const ProfileScreen = () => {
  const { user, isVip, logout } = useContext(AuthContext);
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {isVip && (
          <View style={styles.vipRibbon}>
            <Text style={styles.vipText}>VIP</Text>
          </View>
        )}
        <Image
          source={{ uri: "https://via.placeholder.com/100" }}
          style={styles.pfp}
        />
        <Text style={styles.email}>{user?.email || "Guest"}</Text>
      </View>

      <View style={styles.actions}>
        {!isVip && (
          <TouchableOpacity
            style={styles.vipButton}
            onPress={() => navigation.navigate("VIPGating")}
          >
            <Text style={styles.vipButtonText}>Upgrade to VIP</Text>
          </TouchableOpacity>
        )}

        {isVip && (
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editText}>Change Profile Picture</Text>
          </TouchableOpacity>
        )}

        {/* LOGOUT BUTTON */}
        <TouchableOpacity
          style={[styles.editButton, { marginTop: 20 }]}
          onPress={() => logout(navigation)}
        >
          <Text style={styles.editText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212", padding: 20, alignItems: "center" },
  header: { alignItems: "center", marginTop: 50, position: "relative" },
  vipRibbon: {
    position: "absolute",
    top: -10,
    right: -10,
    backgroundColor: "#1DB954",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    zIndex: 1,
  },
  vipText: { color: "#fff", fontWeight: "bold" },
  pfp: { width: 100, height: 100, borderRadius: 50, marginBottom: 15 },
  email: { fontSize: 18, fontWeight: "bold", color: "#fff" },
  actions: { marginTop: 30, width: "100%", alignItems: "center" },
  vipButton: {
    backgroundColor: "#1DB954",
    padding: 15,
    borderRadius: 10,
    width: "70%",
    alignItems: "center",
    marginBottom: 10,
  },
  vipButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  editButton: { padding: 12, borderRadius: 10, borderWidth: 1, borderColor: "#1DB954", width: "70%", alignItems: "center" },
  editText: { color: "#1DB954", fontWeight: "bold" },
});

export default ProfileScreen;
