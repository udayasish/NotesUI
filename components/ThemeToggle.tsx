import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import { Theme } from "@/constants/theme";

type Props = {
  isDark: boolean;
  onToggle: (value: boolean) => void;
  theme: Theme;
};

const ThemeToggle = ({ isDark, onToggle, theme }: Props) => {
  return (
    <View style={[styles.row, { backgroundColor: theme.surface }]}>
      <View style={styles.label}>
        <Ionicons
          name={isDark ? "moon" : "sunny"}
          size={18}
          color={theme.text}
        />
        <Text style={[styles.labelText, { color: theme.text }]}>
          {isDark ? "Dark mode" : "Light mode"}
        </Text>
      </View>
      <Switch
        value={isDark}
        onValueChange={onToggle}
        trackColor={{
          false: theme.switchTrackOff,
          true: theme.switchTrackOn,
        }}
        thumbColor={theme.switchThumb}
        ios_backgroundColor={theme.switchTrackOff}
      />
    </View>
  );
};

export default ThemeToggle;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
  },
  label: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  labelText: {
    fontSize: 15,
    fontWeight: "500",
  },
});
