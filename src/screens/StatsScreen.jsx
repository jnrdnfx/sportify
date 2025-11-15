import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
  SafeAreaView,
  // I'm adding 'Button' here just to demonstrate
  // how the fix works if you were changing columns.
  Button,
} from "react-native";
import { AuthContext } from "../context/AuthContext";

const StatsScreen = () => {
  // const { isVip } = useContext(AuthContext);
  const isVip = true;

  const [teams, setTeams] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [stats, setStats] = useState(null);
  const [loadingTeams, setLoadingTeams] = useState(true);
  const [loadingStats, setLoadingStats] = useState(false);

  // --- EXAMPLE STATE FOR CHANGING COLUMNS ---
  // If you weren't changing columns, this error wouldn't happen.
  // But if you were, this is how you'd set it up.
  const [numColumns, setNumColumns] = useState(5);
  // -------------------------------------------

  const LEAGUE_ID = 12;
  const SEASON = "2023-2024";
  const API_KEY = "7640a8de8074b8683b8471a35200d676";

  useEffect(() => {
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
  }, []);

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

  /*
  if (!isVip) {
    return (
      <View style={styles.center}>
        <Text style={styles.vipText}>Upgrade to VIP to view stats</Text>
      </View>
    );
  }
  */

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

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.title}>Basketball Teams Stats</Text>

        {/* This button is just to *show* the fix. 
          It changes the state, which would cause the crash.
        */}
        <TouchableOpacity
          title="Toggle Columns (3 or 5)"
          onPress={() => {
            setNumColumns(numColumns === 5 ? 3 : 5);
          }}>
        </TouchableOpacity>

        {loadingTeams ? (
          <ActivityIndicator size="large" color="#FFD700" />
        ) : (
          <FlatList
            // --- THIS IS THE FIX ---
            // By setting the `key` to the same as `numColumns`,
            // React Native will rerender the list when the
            // column count changes, avoiding the error.
            key={numColumns}
            // ---------------------
            data={teams}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderTeamLogo}
            numColumns={numColumns} // Using the state variable
            contentContainerStyle={styles.gridContainer}
          />
        )}

        {/* Stats section */}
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
      </ScrollView>
    </SafeAreaView>
  );
};

// Styles are unchanged
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212", padding: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  vipText: { color: "#FFD700", fontSize: 18, fontWeight: "bold" },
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
});

export default StatsScreen;