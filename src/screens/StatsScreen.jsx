import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  // ScrollView has been removed
  ActivityIndicator,
  SafeAreaView,
} from "react-native";
import { AuthContext } from "../context/AuthContext";
import { useNavigation } from "@react-navigation/native";

const StatsScreen = () => {
  const { isVip } = useContext(AuthContext);
  const navigation = useNavigation();

  const [teams, setTeams] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [stats, setStats] = useState(null);
  const [loadingTeams, setLoadingTeams] = useState(true);
  const [loadingStats, setLoadingStats] = useState(false);

  const LEAGUE_ID = 12;
  const SEASON = "2023-2024";
  const API_KEY = "7640a8de8074b8683b8471a35200d676";

  useEffect(() => {
    if (isVip) {
      const fetchTeams = async () => {
        setLoadingTeams(true);
        try {
          const res = await fetch(
            `https://v1.basketball.api-sports.io/teams?league=${LEAGUE_ID}&season=${SEASON}`,
            {
              method: "GET",
              headers: {
                "x-rapidapi-host": "v1.basketball.api-sports.io",
                "x-rapidapi-key": API_KEY,
              },
            }
          );
          const data = await res.json();
          setTeams(data.response);
        } catch (err) {
          console.log("Error fetching teams:", err);
        } finally {
          setLoadingTeams(false);
        }
      };
      fetchTeams();
    }
  }, [isVip]);

  const fetchStats = async (team) => {
    if (!team) return;
    setLoadingStats(true);
    setStats(null);
    try {
      const res = await fetch(
        `https://v1.basketball.api-sports.io/statistics?league=${LEAGUE_ID}&team=${team.id}&season=${SEASON}`,
        {
          method: "GET",
          headers: {
            "x-rapidapi-host": "v1.basketball.api-sports.io",
            "x-rapidapi-key": API_KEY,
          },
        }
      );
      const data = await res.json();
      setStats(data.response);
    } catch (err) {
      console.log("Error fetching stats:", err);
    } finally {
      setLoadingStats(false);
    }
  };

  const renderTeamLogo = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.teamCard,
        selectedTeam?.id === item.id && { borderColor: "#FFD700" },
      ]}
      onPress={() => {
        setSelectedTeam(item);
        fetchStats(item);
      }}
    >
      {item.logo ? (
        <Image source={{ uri: item.logo }} style={styles.teamLogo} />
      ) : (
        <View style={styles.teamLogoPlaceholder}>
          <Text style={{ color: "#fff" }}>{item.name[0]}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  // --- RECTIFICATION: Render Header for FlatList ---
  const renderHeader = () => (
    <>
      <Text style={styles.title}>Basketball Teams Stats</Text>
      {loadingTeams && <ActivityIndicator size="large" color="#FFD700" />}
    </>
  );

  // --- RECTIFICATION: Render Footer for FlatList ---
  const renderFooter = () => (
    <>
      {loadingStats && (
        <ActivityIndicator
          size="large"
          color="#FFD700"
          style={{ marginTop: 20 }}
        />
      )}

      {stats && (
        <View style={styles.statsContainer}>
          <Text style={styles.statsTitle}>{selectedTeam.name} Statistics</Text>
          <Text style={styles.statsText}>
            Games Played: {stats.games?.played?.all ?? "N/A"}
          </Text>
          <Text style={styles.statsText}>
            Wins: {stats.games?.wins?.all?.total ?? "N/A"} (
            {stats.games?.wins?.all?.percentage ?? "N/A"})
          </Text>
          <Text style={styles.statsText}>
            Losses: {stats.games?.loses?.all?.total ?? "N/A"} (
            {stats.games?.loses?.all?.percentage ?? "N/A"})
          </Text>
          <Text style={styles.statsText}>
            Points For: {stats.points?.for?.total?.all ?? "N/A"} (Avg:{" "}
            {stats.points?.for?.average?.all ?? "N/A"})
          </Text>
          <Text style={styles.statsText}>
            Points Against: {stats.points?.against?.total?.all ?? "N/A"} (Avg:{" "}
            {stats.points?.against?.average?.all ?? "N/A"})
          </Text>
        </View>
      )}
    </>
  );

  // --- The "Gate" Logic (Unchanged) ---
  if (!isVip) {
    return (
      <SafeAreaView style={styles.gateContainer}>
        <View style={styles.gateCenter}>
          <Text style={styles.gateTitle}>Stats is a VIP Feature</Text>
          <Text style={styles.gateText}>
            Upgrade to VIP to view advanced team statistics and more.
          </Text>
          <TouchableOpacity
            style={styles.gateButton}
            onPress={() => navigation.navigate("VIPGating")}
          >
            <Text style={styles.gateButtonText}>Upgrade to VIP</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // --- RECTIFICATION: Swapped ScrollView for FlatList as main container ---
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={loadingTeams ? [] : teams} // Don't render items while teams are loading
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderTeamLogo}
        numColumns={5}
        contentContainerStyle={styles.gridContainer}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  // --- STYLES FOR VIP CONTENT ---
  container: { flex: 1, backgroundColor: "#121212", padding: 16 },
  title: { color: "#fff", fontSize: 22, fontWeight: "bold", marginBottom: 12 },
  gridContainer: {
    paddingVertical: 8,
  },
  teamCard: {
    backgroundColor: "#1e1e1e",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    margin: 4,
    height: 70,
  },
  teamLogo: {
    width: 50,
    height: 50,
    resizeMode: "contain",
  },
  teamLogoPlaceholder: {
    width: 50,
    height: 50,
    backgroundColor: "#333",
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  statsContainer: {
    backgroundColor: "#1e1e1e",
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
  },
  statsTitle: {
    color: "#FFD700",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },
  statsText: { color: "#fff", fontSize: 14, marginBottom: 6 },

  // --- STYLES FOR THE "GATE" (NON-VIP) ---
  gateContainer: {
    flex: 1,
    backgroundColor: "#121212",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  gateCenter: {
    width: "100%",
    backgroundColor: "#1e1e1e",
    borderRadius: 12,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  gateTitle: {
    color: "#FFD700",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
  },
  gateText: {
    color: "#FFFFFF",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 24,
  },
  gateButton: {
    backgroundColor: "#FFD700",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  gateButtonText: {
    color: "#121212",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default StatsScreen;