# Notes UI — View 1 (Notes Listing Screen)

A walkthrough of every file in the project: what it does, how the pieces fit
together, and the actual code with notes inline.

---

## 1. Project structure

```
NotesUI/
├── app/
│   ├── _layout.tsx        # Root navigator (Expo Router)
│   └── index.tsx          # Notes Listing Screen (View 1)
├── components/
│   ├── NoteCard.tsx       # Single pressable note card
│   ├── SearchBar.tsx      # Search input with icon
│   └── ThemeToggle.tsx    # Switch row for light / dark
├── constants/
│   └── theme.ts           # Light + dark color tokens
├── data/
│   └── notes.ts           # Dummy notes data
└── utils/
    └── time.ts            # Relative-time formatter
```

The `@/` alias (configured in `tsconfig.json`) maps to the project root, so
`@/components/NoteCard` resolves to `./components/NoteCard.tsx`.

---

## 2. End-to-end workflow

When the app launches, here's what happens, in order:

1. **Expo Router** boots and renders `app/_layout.tsx`.
2. `_layout.tsx` mounts a `<SafeAreaProvider>` and a `<Stack>` navigator with
   the header hidden — every screen below it gets safe-area context and a
   chromeless container.
3. The default route `/` matches `app/index.tsx` (the Notes Listing Screen).
4. `index.tsx`:
   - Reads the system color scheme with `useColorScheme()`.
   - Reads the window width with `useWindowDimensions()` to decide padding
     and max content width (so a tablet doesn't get a 1000-px-wide card).
   - Holds two pieces of state: the search `query` and a `manualDark`
     override that lets the `Switch` win over the system setting.
   - Picks a theme object (`themes.light` or `themes.dark`) from
     `constants/theme.ts`.
   - Filters the dummy notes by the lowercased `query`.
   - Renders one `<FlatList>` whose `ListHeaderComponent` contains the title,
     `<SearchBar>`, and `<ThemeToggle>`. Each row renders a `<NoteCard>`.
5. **User types in the search box** → `SearchBar` calls `onChangeText` →
   `setQuery` updates state → `useMemo` recomputes the filtered list →
   FlatList re-renders only the visible rows.
6. **User flips the switch** → `ThemeToggle` calls `onToggle(value)` →
   `setManualDark(value)` → the theme object swaps → every component re-renders
   with the new colors. `<StatusBar>` switches its `style` prop in the same
   pass.
7. **User presses a card** → `Pressable` enters its pressed state, the
   `NoteCard` swaps to a slightly scaled / muted style via
   `StyleSheet.compose()`. (No navigation is wired up — that's View 2's job.)

---

## 3. `app/_layout.tsx` — root navigator

Sets up the navigation container and safe-area context for every screen.

```tsx
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
    </SafeAreaProvider>
  );
}
```

**What it does**

- `SafeAreaProvider` makes safe-area insets available to any descendant that
  uses `<SafeAreaView>` or `useSafeAreaInsets()`.
- `<Stack>` is Expo Router's stack navigator. Each file in `app/` becomes a
  screen; `screenOptions={{ headerShown: false }}` hides the default top bar
  so we can design our own header inside `index.tsx`.

---

## 4. `app/index.tsx` — Notes Listing Screen

The single screen for View 1. It wires together state, theme, layout, and the
three reusable components.

```tsx
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  View,
  useColorScheme,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import NoteCard from "@/components/NoteCard";
import SearchBar from "@/components/SearchBar";
import ThemeToggle from "@/components/ThemeToggle";
import { themes } from "@/constants/theme";
import { Note, notes as dummyNotes } from "@/data/notes";

const NotesScreen = () => {
  const systemScheme = useColorScheme();
  const { width } = useWindowDimensions();

  const [manualDark, setManualDark] = useState<boolean | null>(null);
  const [query, setQuery] = useState("");

  // Manual switch wins; otherwise follow OS.
  const isDark =
    manualDark !== null ? manualDark : systemScheme === "dark";
  const theme = isDark ? themes.dark : themes.light;

  // Recompute only when the query changes.
  const filteredNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return dummyNotes;
    return dummyNotes.filter(
      (note) =>
        note.title.toLowerCase().includes(q) ||
        note.content.toLowerCase().includes(q),
    );
  }, [query]);

  // Responsive layout — wider screens get more padding and a capped width.
  const isWide = width >= 600;
  const horizontalPadding = isWide ? 32 : 20;
  const listMaxWidth = isWide ? 720 : width;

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
          { paddingHorizontal: horizontalPadding, maxWidth: listMaxWidth },
        ]}
        style={styles.list}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.titleRow}>
              <Text style={[styles.title, { color: theme.text }]}>Notes</Text>
              <Text style={[styles.count, { color: theme.muted }]}>
                {filteredNotes.length}{" "}
                {filteredNotes.length === 1 ? "note" : "notes"}
              </Text>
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
        renderItem={({ item }) => <NoteCard note={item} theme={theme} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={[styles.emptyIcon, { backgroundColor: theme.surface }]}>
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
```

**Key ideas**

- **`SafeAreaView`** keeps content out from under the status bar / notch.
- **`useColorScheme()` + `manualDark`** — the `Switch` overrides the OS;
  if `manualDark` is `null`, we fall back to the system scheme. That makes
  the toggle feel optional, not a one-way trip.
- **`useMemo` for filtering** — avoids re-filtering when unrelated state
  changes (e.g. the theme toggle).
- **`useWindowDimensions()`** — recomputes on rotation / window resize, so
  `horizontalPadding` and `listMaxWidth` adapt without us listening to
  `Dimensions` events manually.
- **`FlatList` with `ListHeaderComponent`** — the header (title + search +
  toggle) scrolls *with* the list, which is the modern iOS pattern and
  feels better than a fixed top bar over a scroll view.
- **`ListEmptyComponent`** — shows a friendly empty state when the search
  yields nothing.

The styles below use only `StyleSheet.create()`; the only inline values are
theme colors, which must be dynamic.

```tsx
const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  list: { flex: 1 },
  listContent: {
    paddingTop: 8,
    paddingBottom: 32,
    alignSelf: "center",
    width: "100%",
  },
  header: { paddingTop: 8, paddingBottom: 16, gap: 16 },
  titleRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  title: { fontSize: 32, fontWeight: "700", letterSpacing: -0.5 },
  count: { fontSize: 13, fontWeight: "500", marginBottom: 4 },
  searchWrapper: { marginTop: 4 },
  toggleWrapper: { marginTop: 4 },
  separator: { height: 12 },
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
  emptyTitle: { fontSize: 16, fontWeight: "600" },
  emptyHint: { fontSize: 13 },
});
```

---

## 5. `components/NoteCard.tsx` — pressable note row

Renders one note card. Wrapped in `Pressable`, swaps style on press, and
demonstrates **both** `StyleSheet.compose()` and `StyleSheet.flatten()`.

```tsx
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
  // flatten() merges static + theme color into one resolved style object.
  const titleStyle = StyleSheet.flatten([styles.title, { color: theme.text }]);
  const previewStyle = StyleSheet.flatten([
    styles.preview,
    { color: theme.subtext },
  ]);

  return (
    <Pressable
      onPress={() => onPress?.(note)}
      // compose() returns the second style on top of the first when pressed.
      style={({ pressed }) =>
        StyleSheet.compose(
          [
            styles.card,
            { backgroundColor: theme.card, borderColor: theme.cardBorder },
          ],
          pressed && [styles.pressed, { backgroundColor: theme.surface }],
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
```

**What's worth noticing**

- **`Pressable`** gives us a `pressed` boolean for free — we use it to swap
  the card to a slightly muted background and a 0.985× scale.
- **`StyleSheet.compose(a, b)`** returns `a` if `b` is falsy, so the
  unpressed state is a single style object (no array allocation, better
  reference-equality for memoized children).
- **`StyleSheet.flatten([a, b])`** merges arrays of styles into one
  resolved object — useful when we want to pass a single `style` object
  rather than an array.
- **`numberOfLines`** does the visual truncation: `1` for the title, `2`
  for the preview snippet. Matches the Figma mock.
- **`formatRelativeTime`** turns the timestamp into "Just now", "3h ago",
  "Yesterday", or a short date.

```tsx
const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 8,
  },
  pressed: { opacity: 0.85, transform: [{ scale: 0.985 }] },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
  },
  title: { flex: 1, fontSize: 17, fontWeight: "600", lineHeight: 22 },
  timestamp: { fontSize: 12, fontWeight: "500", marginTop: 2 },
  preview: { fontSize: 14, lineHeight: 20 },
});
```

---

## 6. `components/SearchBar.tsx` — search input

A presentational wrapper around `TextInput` with a leading icon. Stateless —
the parent owns the value, this component just forwards the change.

```tsx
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
  input: { flex: 1, fontSize: 15, padding: 0 },
});
```

**Notes**

- **Controlled input** — `value` and `onChangeText` are wired to the parent's
  `query` state in `index.tsx`.
- **`clearButtonMode="while-editing"`** shows a native clear (×) button on iOS.
- **`returnKeyType="search"`** changes the keyboard's return key label.
- **`padding: 0`** on the `TextInput` removes the default vertical padding so
  the icon and text align cleanly.

---

## 7. `components/ThemeToggle.tsx` — light/dark switch

A row with an icon, label, and a `Switch`.

```tsx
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
  label: { flexDirection: "row", alignItems: "center", gap: 10 },
  labelText: { fontSize: 15, fontWeight: "500" },
});
```

**Notes**

- The icon and label flip between sun/"Light mode" and moon/"Dark mode"
  based on `isDark`.
- The `Switch`'s `trackColor` and `thumbColor` come from the theme so the
  control itself follows the palette.

---

## 8. `constants/theme.ts` — color tokens

A `Record<"light" | "dark", Theme>` of color tokens. Centralizing them here
means every component takes a single `theme` prop and never hard-codes a
color.

```ts
export type ThemeName = "light" | "dark";

export type Theme = {
  background: string;
  surface: string;
  card: string;
  cardBorder: string;
  text: string;
  subtext: string;
  muted: string;
  accent: string;
  searchBg: string;
  divider: string;
  switchTrackOff: string;
  switchTrackOn: string;
  switchThumb: string;
};

export const themes: Record<ThemeName, Theme> = {
  light: {
    background: "#FFFFFF",
    surface: "#F7F7F8",
    card: "#FFFFFF",
    cardBorder: "rgba(0, 0, 0, 0.08)",
    text: "#0A0A0F",
    subtext: "#5C5C66",
    muted: "#9A9AA3",
    accent: "#6C63FF",
    searchBg: "#F1F1F4",
    divider: "rgba(0, 0, 0, 0.06)",
    switchTrackOff: "#D6D6DC",
    switchTrackOn: "#6C63FF",
    switchThumb: "#FFFFFF",
  },
  dark: {
    background: "#0E0E12",
    surface: "#15151B",
    card: "#1A1A22",
    cardBorder: "rgba(255, 255, 255, 0.08)",
    text: "#F5F5F7",
    subtext: "#B0B0BA",
    muted: "#7A7A85",
    accent: "#9D97FF",
    searchBg: "#1E1E26",
    divider: "rgba(255, 255, 255, 0.06)",
    switchTrackOff: "#2C2C36",
    switchTrackOn: "#6C63FF",
    switchThumb: "#FFFFFF",
  },
};
```

**Why a typed `Theme` shape?** It guarantees the dark and light objects have
exactly the same keys — TypeScript will yell if one is missing a token.

---

## 9. `data/notes.ts` — dummy data

Ten hand-written sample notes. Each note has an `id`, `title`, `content`, and
a `Date` timestamp. Real-app code would fetch this from storage / an API; for
View 1 we just import the array.

```ts
export type Note = {
  id: string;
  title: string;
  content: string;
  timestamp: Date;
};

export const notes: Note[] = [
  {
    id: "1",
    title: "Meeting Notes",
    content: "Discussed Q2 goals and team restructuring. ...",
    timestamp: new Date(2026, 4, 10, 9, 30),
  },
  // ... 9 more entries
];
```

(Months in `new Date(...)` are zero-indexed — `4` = May.)

---

## 10. `utils/time.ts` — relative-time formatter

A tiny helper so we don't pull in `date-fns`. Takes a `Date` and returns a
human string: "Just now", "3m ago", "5h ago", "Yesterday", "3d ago", or a
short date for anything older than a week.

```ts
const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const WEEK = 7 * DAY;

export function formatRelativeTime(date: Date, now: Date = new Date()): string {
  const diff = now.getTime() - date.getTime();

  if (diff < MINUTE) return "Just now";
  if (diff < HOUR) return `${Math.floor(diff / MINUTE)}m ago`;
  if (diff < DAY) return `${Math.floor(diff / HOUR)}h ago`;
  if (diff < WEEK) {
    const d = Math.floor(diff / DAY);
    return d === 1 ? "Yesterday" : `${d}d ago`;
  }
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}
```

The `now` parameter defaults to the current time but is overridable, which
makes the function trivially testable.

---

## 11. Requirements coverage

| Requirement                                | Where                                  |
| ------------------------------------------ | -------------------------------------- |
| `FlatList` for rendering notes             | `app/index.tsx`                        |
| Searchable `TextInput`                     | `components/SearchBar.tsx`             |
| Card with title + preview + timestamp      | `components/NoteCard.tsx`              |
| `Pressable` wrapping each card             | `components/NoteCard.tsx`              |
| `Switch` for light / dark                  | `components/ThemeToggle.tsx`           |
| `useColorScheme()` for system theme        | `app/index.tsx`                        |
| `useWindowDimensions()` for responsiveness | `app/index.tsx`                        |
| `StyleSheet.create()` only                 | every component                        |
| `StyleSheet.compose()`                     | `components/NoteCard.tsx` (Pressable)  |
| `StyleSheet.flatten()`                     | `components/NoteCard.tsx` (titleStyle) |
| Dummy notes data                           | `data/notes.ts`                        |
| No navigation                              | nothing on press besides visual state  |
| Reusable components                        | `NoteCard`, `SearchBar`, `ThemeToggle` |

---

## 12. How to run

```bash
npm install     # if you haven't already
npm start       # launches Expo dev server
# then press 'a' for Android, 'i' for iOS, or 'w' for web
```
