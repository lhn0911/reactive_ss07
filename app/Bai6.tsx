import React, { createContext, useState, useContext } from "react";
import { View, Text, StyleSheet, Switch } from "react-native";

type Theme = "light" | "dark";

type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemedBox({ text }: { text: string }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <View
      style={[
        styles.box,
        { backgroundColor: isDark ? "#333" : "#eee" },
      ]}
    >
      <Text style={{ color: isDark ? "#fff" : "#000" }}>{text}</Text>
    </View>
  );
}

export default function Bai6() {
  return (
    <ThemeProvider>
      <MainScreen />
    </ThemeProvider>
  );
}

function MainScreen() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? "#000" : "#fff" },
      ]}
    >
      <Switch value={isDark} onValueChange={toggleTheme} />
      <ThemedBox text="Xin chào" />
      <ThemedBox text="Đây là Todo List" />
      <ThemedBox text="Chuyển đổi Light/Dark mode" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  box: {
    padding: 20,
    margin: 10,
    borderRadius: 8,
    width: "80%",
    alignItems: "center",
  },
});
