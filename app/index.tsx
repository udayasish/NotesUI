import NoteCard from "@/components/NoteCard";
import NoteEditorScreen from "@/components/NoteEditorScreen";
import SearchBar from "@/components/SearchBar";
import ThemeToggle from "@/components/ThemeToggle";
import { themes } from "@/constants/theme";
import { Note, notes as dummyNotes } from "@/data/notes";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  useColorScheme,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ViewMode = "list" | "editor";

const NotesScreen = () => {
  const systemScheme = useColorScheme();

  const { width } = useWindowDimensions();
  console.log(width);

  const [manualDark, setManualDark] = useState<boolean | null>(null);
  const [query, setQuery] = useState("");
  const [view, setView] = useState<ViewMode>("list");
  const [activeNote, setActiveNote] = useState<Note | null>(null);

  const isDark = manualDark !== null ? manualDark : systemScheme === "dark";
  const theme = isDark ? themes.dark : themes.light;

  const filteredNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return dummyNotes;
    return dummyNotes.filter(
      (note) =>
        note.title.toLowerCase().includes(q) ||
        note.content.toLowerCase().includes(q),
    );
  }, [query]);

  const isWide = width >= 600;
  const horizontalPadding = isWide ? 32 : 20;
  const listMaxWidth = isWide ? 720 : width;

  const openEditor = (note: Note | null) => {
    setActiveNote(note);
    setView("editor");
  };

  const closeEditor = () => setView("list");

  if (view === "editor") {
    return (
      <NoteEditorScreen
        note={activeNote}
        theme={theme}
        isDark={isDark}
        onBack={closeEditor}
      />
    );
  }

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.background }]}
      edges={["top", "left", "right"]}
    >
      <StatusBar style={isDark ? "light" : "dark"} />

      <FlatList
        data={filteredNotes}
        keyExtractor={(item: Note) => item.id}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingHorizontal: horizontalPadding,
            maxWidth: listMaxWidth,
          },
        ]}
        style={styles.list}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.titleRow}>
              <Text style={[styles.title, { color: theme.text }]}>Notes</Text>
              <View style={styles.titleActions}>
                <Text style={[styles.count, { color: theme.muted }]}>
                  {filteredNotes.length}{" "}
                  {filteredNotes.length === 1 ? "note" : "notes"}
                </Text>
                <Pressable
                  onPress={() => openEditor(null)}
                  hitSlop={8}
                  style={({ pressed }) =>
                    StyleSheet.compose(
                      [styles.addButton, { backgroundColor: theme.accent }],
                      pressed && styles.addButtonPressed,
                    )
                  }
                >
                  <Ionicons name="add" size={22} color="#FFFFFF" />
                </Pressable>
              </View>
            </View>

            <View style={styles.searchWrapper}>
              <SearchBar value={query} onChangeText={setQuery} theme={theme} />
            </View>

            <View style={styles.toggleWrapper}>
              <ThemeToggle
                isDark={isDark}
                onToggle={setManualDark}
                theme={theme}
              />
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <NoteCard note={item} theme={theme} onPress={openEditor} />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View
              style={[styles.emptyIcon, { backgroundColor: theme.surface }]}
            >
              <Ionicons name="search" size={26} color={theme.muted} />
            </View>
            <Text style={[styles.emptyTitle, { color: theme.text }]}>
              No notes found
            </Text>
            <Text style={[styles.emptyHint, { color: theme.muted }]}>
              Try a different search term
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default NotesScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingTop: 8,
    paddingBottom: 32,
    alignSelf: "center",
    width: "100%",
  },
  header: {
    paddingTop: 8,
    paddingBottom: 16,
    gap: 16,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  titleActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  count: {
    fontSize: 13,
    fontWeight: "500",
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.96 }],
  },
  searchWrapper: {
    marginTop: 4,
  },
  toggleWrapper: {
    marginTop: 4,
  },
  separator: {
    height: 12,
  },
  empty: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 64,
    gap: 6,
  },
  emptyIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  emptyHint: {
    fontSize: 13,
  },
});
