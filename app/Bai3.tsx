import React, { useRef } from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from "react-native";

export default function AutoFocusInput() {
  const inputRef = useRef<TextInput>(null);

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  return (
    <View style={styles.container}>
      <TextInput
        ref={inputRef}
        style={styles.input}
        placeholder="Nhập nội dung..."
      />
      <TouchableOpacity style={styles.button} onPress={handleFocus}>
        <Text style={styles.buttonText}>Focus vào ô nhập liệu</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f4fbff" },
  input: { width: "80%", borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 5, marginBottom: 20, fontSize: 16 },
  button: { backgroundColor: "#2196F3", paddingVertical: 12, paddingHorizontal: 20, borderRadius: 5 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" }
});
