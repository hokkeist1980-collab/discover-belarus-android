import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { DropdownField } from "../components/DropdownField";
import { commonStyles, theme } from "../theme/theme";

const dropdowns = [
  { key: "d1", label: "Список 1", placeholder: "Выберите значение", options: ["Вариант A", "Вариант B", "Вариант C"] },
  { key: "d2", label: "Список 2", placeholder: "Выберите значение", options: ["Вариант A", "Вариант B", "Вариант C"] },
  { key: "d3", label: "Список 3", placeholder: "Выберите значение", options: ["Вариант A", "Вариант B", "Вариант C"] },
  { key: "d4", label: "Список 4", placeholder: "Выберите значение", options: ["Вариант A", "Вариант B", "Вариант C"] },
  { key: "d5", label: "Список 5", placeholder: "Выберите значение", options: ["Вариант A", "Вариант B", "Вариант C"] },
] as const;

export function MainScreen() {
  const [values, setValues] = useState<Record<string, string | null>>({});

  return (
    <ScrollView style={commonStyles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.kicker}>DISCOVER BELARUS</Text>
      <Text style={commonStyles.title}>Главный экран</Text>
      <Text style={commonStyles.subtitle}>Выберите параметры для путешествия. Названия списков и значения можно заменить позже.</Text>
      <View style={styles.formCard}>
        {dropdowns.map((d) => (
          <DropdownField
            key={d.key}
            label={d.label}
            placeholder={d.placeholder}
            options={d.options}
            value={values[d.key] ?? null}
            onChange={(value) => setValues((prev) => ({ ...prev, [d.key]: value }))}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 40 },
  kicker: { color: theme.colors.primary, fontWeight: "800", fontSize: 12, letterSpacing: 1.5, marginBottom: 8 },
  formCard: {
    backgroundColor: theme.colors.surfaceAlt,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
});
