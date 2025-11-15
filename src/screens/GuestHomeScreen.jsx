import React from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import * as Animatable from "react-native-animatable";
import Ionicons from "react-native-vector-icons/Ionicons";

const GuestHomeScreen = ({ navigation }) => {
  const mockScores = [
    { id: "1", match: "Team A vs Team B", score: "2-1" },
    { id: "2", match: "Team C vs Team D", score: "0-0" },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        <Ionicons name="stats-chart-outline" size={28} color="#1DB954" /> Live Scores
      </Text>
      <FlatList
        data={mockScores}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Animatable.View animation="fadeInUp" duration={800} style={styles.card}>
            <Text style={styles.match}>{item.match}</Text>
            <Text style={styles.score}>{item.score}</Text>
          </Animatable.View>
        )}
      />

      <TouchableOpacity
        style={styles.authButton}
        onPress={() => navigation.navigate("AuthStack")}
      >
        <Text style={styles.authButtonText}>Login / Signup for more features</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#121212" },
  title: { fontSize: 24, fontWeight: "bold", color: "#1DB954", marginBottom: 20 },
  card: { padding: 20, marginBottom: 15, borderRadius: 12, backgroundColor: "#1e1e1e" },
  match: { fontSize: 18, color: "#fff", marginBottom: 5 },
  score: { fontSize: 16, color: "#aaa" },
  authButton: { marginTop: 20, padding: 15, backgroundColor: "#1DB954", borderRadius: 20, alignItems: "center" },
  authButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});

export default GuestHomeScreen;
