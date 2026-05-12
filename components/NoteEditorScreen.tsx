import { Theme } from "@/constants/theme";
import { Note } from "@/data/notes";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import React, { useMemo, useState } from "react";
import {
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HEADER_IMAGE = {
  uri: "https://images.unsplash.com/photo-1557683316-973673baf926?w=1200&q=80&auto=format&fit=crop",
};

type Props = {
  note: Note | null;
  theme: Theme;
  isDark: boolean;
  onBack: () => void;
  onSave?: (data: { title: string; content: string }) => void;
};

const NoteEditorScreen = ({ note, theme, onBack, onSave }: Props) => {
  const { width, height } = useWindowDimensions();

  const [title, setTitle] = useState(note?.title ?? "");
  const [content, setContent] = useState(note?.content ?? "");

  const isWide = width >= 600;
  const horizontalPadding = isWide ? 32 : 20;
  const headerHeight = Math.min(260, Math.max(200, height * 0.3));
  const bodyMaxWidth = isWide ? 720 : width;
  const contentMinHeight = Math.max(240, height - headerHeight - 220);

  // StyleSheet.flatten — merge static + dynamic header text styles
  const headerLabelStyle = StyleSheet.flatten([
    styles.headerLabel,
    { color: "rgba(255,255,255,0.85)" },
  ]);

  const dateString = useMemo(() => {
    const d = note?.timestamp ?? new Date();
    return d.toLocaleString(undefined, {
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  }, [note]);

  const handleSave = () => {
    onSave?.({ title, content });
    onBack();
  };

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <StatusBar style="light" />

      <ImageBackground
        source={HEADER_IMAGE}
        style={[styles.header, { height: headerHeight }]}
        imageStyle={styles.headerImage}
      >
        <View style={styles.overlay} />
        <SafeAreaView edges={["top"]} style={styles.headerSafe}>
          <View
            style={[
              styles.topRow,
              { paddingHorizontal: horizontalPadding },
            ]}
          >
            <Pressable
              onPress={onBack}
              hitSlop={10}
              style={({ pressed }) =>
                StyleSheet.compose(
                  styles.iconButton,
                  pressed && styles.iconButtonPressed,
                )
              }
            >
              <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
            </Pressable>

            <Pressable
              onPress={handleSave}
              style={({ pressed }) =>
                StyleSheet.compose(
                  styles.saveButton,
                  pressed && styles.saveButtonPressed,
                )
              }
            >
              <Ionicons name="checkmark" size={16} color="#FFFFFF" />
              <Text style={styles.saveText}>Save</Text>
            </Pressable>
          </View>

          <View
            style={[
              styles.headerMeta,
              { paddingHorizontal: horizontalPadding },
            ]}
          >
            <Text style={headerLabelStyle}>
              {note ? "Editing note" : "New note"}
            </Text>
            <Text style={styles.headerDate} numberOfLines={1}>
              {dateString}
            </Text>
          </View>
        </SafeAreaView>
      </ImageBackground>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={0}
        style={styles.body}
      >
        <ScrollView
          contentContainerStyle={[
            styles.bodyContent,
            {
              paddingHorizontal: horizontalPadding,
              maxWidth: bodyMaxWidth,
            },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="Title"
            placeholderTextColor={theme.muted}
            style={[styles.titleInput, { color: theme.text }]}
            multiline
            scrollEnabled={false}
          />
          <View
            style={[styles.divider, { backgroundColor: theme.divider }]}
          />
          <TextInput
            value={content}
            onChangeText={setContent}
            placeholder="Start writing..."
            placeholderTextColor={theme.muted}
            style={[
              styles.contentInput,
              { color: theme.subtext, minHeight: contentMinHeight },
            ]}
            multiline
            textAlignVertical="top"
            scrollEnabled={false}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default NoteEditorScreen;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  header: {
    width: "100%",
    overflow: "hidden",
  },
  headerImage: {
    resizeMode: "cover",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(20, 18, 40, 0.45)",
  },
  headerSafe: {
    flex: 1,
    justifyContent: "space-between",
    paddingBottom: 22,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 10,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0, 0, 0, 0.28)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255, 255, 255, 0.18)",
  },
  iconButtonPressed: {
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    transform: [{ scale: 0.96 }],
  },
  saveButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 22,
    backgroundColor: "rgba(108, 99, 255, 0.95)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255, 255, 255, 0.25)",
  },
  saveButtonPressed: {
    backgroundColor: "rgba(76, 67, 220, 0.95)",
    transform: [{ scale: 0.97 }],
  },
  saveText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  headerMeta: {
    gap: 4,
  },
  headerLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  headerDate: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "600",
    letterSpacing: -0.2,
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    paddingTop: 22,
    paddingBottom: 48,
    alignSelf: "center",
    width: "100%",
  },
  titleInput: {
    fontSize: 26,
    fontWeight: "700",
    lineHeight: 32,
    letterSpacing: -0.4,
    paddingVertical: 6,
    minHeight: 44,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: 14,
  },
  contentInput: {
    fontSize: 16,
    lineHeight: 25,
    paddingTop: 2,
    paddingBottom: 40,
  },
});
