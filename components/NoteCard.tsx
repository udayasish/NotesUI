import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Theme } from "@/constants/theme";
import { Note } from "@/data/notes";
import { formatRelativeTime } from "@/utils/time";

type Props = {
  note: Note;
  theme: Theme;
  onPress?: (note: Note) => void;
};

const NoteCard = ({ note, theme, onPress }: Props) => {
  const titleStyle = StyleSheet.flatten([styles.title, { color: theme.text }]);
  const previewStyle = StyleSheet.flatten([
    styles.preview,
    { color: theme.subtext },
  ]);

  return (
    <Pressable
      onPress={() => onPress?.(note)}
      style={({ pressed }) =>
        StyleSheet.compose(
          [
            styles.card,
            {
              backgroundColor: theme.card,
              borderColor: theme.cardBorder,
            },
          ],
          pressed && [
            styles.pressed,
            { backgroundColor: theme.surface },
          ],
        )
      }
    >
      <View style={styles.headerRow}>
        <Text style={titleStyle} numberOfLines={1}>
          {note.title}
        </Text>
        <Text style={[styles.timestamp, { color: theme.muted }]}>
          {formatRelativeTime(note.timestamp)}
        </Text>
      </View>
      <Text style={previewStyle} numberOfLines={2}>
        {note.content}
      </Text>
    </Pressable>
  );
};

export default NoteCard;

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 8,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.985 }],
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
  },
  title: {
    flex: 1,
    fontSize: 17,
    fontWeight: "600",
    lineHeight: 22,
  },
  timestamp: {
    fontSize: 12,
    fontWeight: "500",
    marginTop: 2,
  },
  preview: {
    fontSize: 14,
    lineHeight: 20,
  },
});
