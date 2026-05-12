import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { Theme } from "@/constants/theme";

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  theme: Theme;
  placeholder?: string;
};

const SearchBar = ({
  value,
  onChangeText,
  theme,
  placeholder = "Search notes...",
}: Props) => {
  return (
    <View style={[styles.wrapper, { backgroundColor: theme.searchBg }]}>
      <Ionicons name="search" size={18} color={theme.muted} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.muted}
        style={[styles.input, { color: theme.text }]}
        returnKeyType="search"
        clearButtonMode="while-editing"
        autoCorrect={false}
        autoCapitalize="none"
      />
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 14,
  },
  input: {
    flex: 1,
    fontSize: 15,
    padding: 0,
  },
});
