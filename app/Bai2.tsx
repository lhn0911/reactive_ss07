import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Bai2() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.clock}>
        {time.toLocaleTimeString()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f4fbff" },
  clock: { fontSize: 48, fontWeight: "bold", color: "#333" }
});
