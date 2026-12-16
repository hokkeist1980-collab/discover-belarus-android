import React, { useMemo, useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { theme } from "../theme/theme";
import { daysInMonth, formatDateRu, pad2, parseDateKey, todayKey } from "../lib/date";

type Props = {
  label: string;
  value: string | null; // YYYY-MM-DD
  onChange: (value: string) => void;
  minYear?: number;
  maxYear?: number;
};

const MONTHS = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь",
];

export function DateField({ label, value, onChange, minYear = 2024, maxYear = 2035 }: Props) {
  const [open, setOpen] = useState(false);
  const base = parseDateKey(value ?? todayKey()) ?? new Date();
  const [year, setYear] = useState(base.getFullYear());
  const [month, setMonth] = useState(base.getMonth() + 1);
  const [day, setDay] = useState(base.getDate());

  const years = useMemo(() => {
    const arr: number[] = [];
    for (let y = minYear; y <= maxYear; y++) arr.push(y);
    return arr;
  }, [minYear, maxYear]);

  const maxDay = daysInMonth(year, month);
  const days = useMemo(() => Array.from({ length: maxDay }, (_, i) => i + 1), [maxDay]);

  const openPicker = () => {
    const d = parseDateKey(value ?? todayKey()) ?? new Date();
    setYear(d.getFullYear());
    setMonth(d.getMonth() + 1);
    setDay(d.getDate());
    setOpen(true);
  };

  const apply = () => {
    const safeDay = Math.min(day, daysInMonth(year, month));
    onChange(`${year}-${pad2(month)}-${pad2(safeDay)}`);
    setOpen(false);
  };

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <Pressable style={styles.input} onPress={openPicker}>
        <Text style={[styles.inputText, !value && styles.placeholder]}>
          {value ? formatDateRu(value) : "Выберите дату"}
        </Text>
        <Text style={styles.arrow}>📅</Text>
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <Pressable style={styles.sheet} onPress={() => {}}>
            <Text style={styles.sheetTitle}>{label}</Text>
            <View style={styles.columns}>
              <View style={styles.col}>
                <Text style={styles.colLabel}>День</Text>
                <ScrollView style={styles.colScroll} showsVerticalScrollIndicator={false}>
                  {days.map((d) => (
                    <Pressable key={d} style={[styles.opt, d === Math.min(day, maxDay) && styles.optSel]} onPress={() => setDay(d)}>
                      <Text style={[styles.optText, d === Math.min(day, maxDay) && styles.optTextSel]}>{d}</Text>
                    </Pressable>
                  ))}
                </ScrollView>
              </View>
              <View style={[styles.col, styles.colMonth]}>
                <Text style={styles.colLabel}>Месяц</Text>
                <ScrollView style={styles.colScroll} showsVerticalScrollIndicator={false}>
                  {MONTHS.map((name, idx) => {
                    const m = idx + 1;
                    return (
                      <Pressable key={name} style={[styles.opt, m === month && styles.optSel]} onPress={() => setMonth(m)}>
                        <Text style={[styles.optText, m === month && styles.optTextSel]}>{name}</Text>
                      </Pressable>
                    );
                  })}
                </ScrollView>
              </View>
              <View style={styles.col}>
                <Text style={styles.colLabel}>Год</Text>
                <ScrollView style={styles.colScroll} showsVerticalScrollIndicator={false}>
                  {years.map((y) => (
                    <Pressable key={y} style={[styles.opt, y === year && styles.optSel]} onPress={() => setYear(y)}>
                      <Text style={[styles.optText, y === year && styles.optTextSel]}>{y}</Text>
                    </Pressable>
                  ))}
                </ScrollView>
              </View>
            </View>
            <View style={styles.actions}>
              <Pressable style={styles.actionBtn} onPress={() => setOpen(false)}>
                <Text style={styles.actionCancel}>Отмена</Text>
              </Pressable>
              <Pressable style={[styles.actionBtn, styles.actionApply]} onPress={apply}>
                <Text style={styles.actionApplyText}>Выбрать</Text>
              </Pressable>
            </View>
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
  inputText: { fontSize: 15, color: theme.colors.text },
  placeholder: { color: theme.colors.mutedText },
  arrow: { fontSize: 16 },
  backdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.25)", justifyContent: "flex-end" },
  sheet: {
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  sheetTitle: { fontSize: 18, fontWeight: "700", color: theme.colors.text, marginBottom: 12 },
  columns: { flexDirection: "row", gap: 8 },
  col: { flex: 1 },
  colMonth: { flex: 1.5 },
  colLabel: { fontSize: 12, color: theme.colors.mutedText, marginBottom: 6, fontWeight: "600" },
  colScroll: { maxHeight: 260 },
  opt: { paddingVertical: 10, paddingHorizontal: 8, borderRadius: 8, marginBottom: 4 },
  optSel: { backgroundColor: theme.colors.accent },
  optText: { color: theme.colors.text, textAlign: "center" },
  optTextSel: { color: theme.colors.primary, fontWeight: "700" },
  actions: { flexDirection: "row", justifyContent: "flex-end", gap: 10, marginTop: 14 },
  actionBtn: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 10 },
  actionCancel: { color: theme.colors.mutedText, fontWeight: "600" },
  actionApply: { backgroundColor: theme.colors.primary },
  actionApplyText: { color: theme.colors.primaryText, fontWeight: "700" },
});
