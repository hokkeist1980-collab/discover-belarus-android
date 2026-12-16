import React, { useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { theme } from "../theme/theme";

type Props<T extends string | number> = {
  label: string;
  placeholder: string;
  value: T | null;
  options: readonly T[];
  onChange: (value: T) => void;
  formatValue?: (value: T) => string;
};

export function SelectField<T extends string | number>({
  label,
  placeholder,
  value,
  options,
  onChange,
  formatValue,
}: Props<T>) {
  const [open, setOpen] = useState(false);
  const display = value === null ? placeholder : (formatValue ? formatValue(value) : String(value));

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <Pressable style={styles.input} onPress={() => setOpen(true)}>
        <Text style={[styles.inputText, value === null && styles.placeholder]}>{display}</Text>
        <Text style={styles.arrow}>▼</Text>
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <Pressable style={styles.sheet} onPress={() => {}}>
            <Text style={styles.sheetTitle}>{label}</Text>
            <ScrollView style={styles.list} contentContainerStyle={{ paddingBottom: 8 }}>
              {options.map((opt) => {
                const selected = opt === value;
                const text = formatValue ? formatValue(opt) : String(opt);
                return (
                  <Pressable
                    key={String(opt)}
                    style={[styles.option, selected && styles.optionSelected]}
                    onPress={() => {
                      onChange(opt);
                      setOpen(false);
                    }}
                  >
                    <Text style={[styles.optionText, selected && styles.optionTextSelected]}>{text}</Text>
                  </Pressable>
                );
              })}
            </ScrollView>
            <Pressable style={styles.closeBtn} onPress={() => setOpen(false)}>
              <Text style={styles.closeBtnText}>Закрыть</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: theme.spacing.md },
  label: { fontSize: 14, fontWeight: "600", color: theme.colors.text, marginBottom: 6 },
  input: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    paddingHorizontal: 14,
    paddingVertical: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  inputText: { fontSize: 15, color: theme.colors.text, flex: 1, paddingRight: 8 },
  placeholder: { color: theme.colors.mutedText },
  arrow: { color: theme.colors.mutedText, fontSize: 12 },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.25)",
    justifyContent: "flex-end",
  },
  sheet: {
    maxHeight: "75%",
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  sheetTitle: { fontSize: 18, fontWeight: "700", color: theme.colors.text, marginBottom: 10 },
  list: { flexGrow: 0 },
  option: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
    marginBottom: 6,
    backgroundColor: theme.colors.surfaceAlt,
  },
  optionSelected: { backgroundColor: theme.colors.accent, borderWidth: 1, borderColor: theme.colors.primary },
  optionText: { color: theme.colors.text, fontSize: 15 },
  optionTextSelected: { color: theme.colors.primary, fontWeight: "700" },
  closeBtn: { paddingVertical: 12, alignItems: "center" },
  closeBtnText: { color: theme.colors.primary, fontWeight: "700" },
});
