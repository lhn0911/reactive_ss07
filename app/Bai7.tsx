import React from "react";
import { View, Text, FlatList, StyleSheet, useWindowDimensions } from "react-native";

export default function Bai7() {
  const { width, height } = useWindowDimensions();
  const isPortrait = height >= width;

  const data = Array.from({ length: 10 }, (_, i) => `Item ${i + 1}`);

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        numColumns={isPortrait ? 1 : 2}
        key={isPortrait ? "portrait" : "landscape"} 
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <View style={[styles.item, { flex: 1 }]}>
            <Text style={styles.text}>{item}</Text>
          </View>
        )}
        contentContainerStyle={{ alignItems: "center" }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4fbff", padding: 10 },
  item: {
    backgroundColor: "#2196F3",
    margin: 8,
    padding: 20,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 120,
  },
  text: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});
