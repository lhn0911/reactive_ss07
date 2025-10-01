import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useNetInfo } from "@react-native-community/netinfo";

export default function Bai4() {
  const netInfo = useNetInfo();

  return (
    <View style={styles.container}>
      {!netInfo.isConnected && (
        <View style={styles.offlineBanner}>
          <Text style={styles.offlineText}>Mất kết nối mạng!</Text>
        </View>
      )}
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          Trạng thái: {netInfo.isConnected ? "Có kết nối" : "Mất kết nối"}
        </Text>
        <Text style={styles.infoText}>
          Loại kết nối: {netInfo.type}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4fbff", justifyContent: "center", alignItems: "center" },
  offlineBanner: { 
    position: "absolute", 
    top: 0, 
    left: 0, 
    right: 0, 
    backgroundColor: "red", 
    padding: 12 
  },
  offlineText: { color: "#fff", fontWeight: "bold", textAlign: "center" },
  infoContainer: { alignItems: "center" },
  infoText: { fontSize: 18, marginVertical: 8, color: "#333" }
});
