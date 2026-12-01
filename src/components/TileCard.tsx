import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { TileItem } from "../data/tiles";
import { theme } from "../theme/theme";

type Props = {
  item: TileItem;
  onPress: (item: TileItem) => void;
};

export function TileCard({ item, onPress }: Props) {
  return (
    <Pressable style={({ pressed }) => [styles.card, pressed && styles.pressed]} onPress={() => onPress(item)}>
      <View style={styles.badge} />
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.subtitle}>{item.subtitle}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
    minHeight: 120,
  },
  pressed: { opacity: 0.85 },
  badge: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: theme.colors.surfaceAlt,
    marginBottom: 12,
  },
  title: { fontSize: 16, fontWeight: "700", color: theme.colors.text, marginBottom: 4 },
  subtitle: { fontSize: 13, color: theme.colors.mutedText, lineHeight: 18 },
});
