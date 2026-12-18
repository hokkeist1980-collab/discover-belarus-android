import React, { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { SelectField } from "../../components/SelectField";
import { DateField } from "../../components/DateField";
import { theme, commonStyles } from "../../theme/theme";
import { findRoute, getCities, getThemes } from "../../lib/routeMatching";
import { addDays, diffDays, isEndAfterStart, todayKey } from "../../lib/date";
import type { City, RouteTheme, TransportMode } from "../../types/travel";

const DAY_OPTIONS = Array.from({ length: 30 }, (_, i) => i + 1);
const TRANSPORT_OPTIONS: TransportMode[] = ["авто", "автобус", "поезд"];

export default function RouteBuilderScreen() {
  const router = useRouter();
  const cities = useMemo(() => getCities(), []);
  const themes = useMemo(() => getThemes(), []);

  const [from, setFrom] = useState<City | null>("Минск");
  const [to, setTo] = useState<City | null>("Брест");
  const [tripTheme, setTripTheme] = useState<RouteTheme | null>("замки");
  const [days, setDays] = useState<number>(2);
  const [startDate, setStartDate] = useState<string>(todayKey());
  const [endDate, setEndDate] = useState<string>(addDays(todayKey(), 1));
  const [transport, setTransport] = useState<TransportMode>("авто");
  const [error, setError] = useState<string>("");

  const onDaysChange = (value: number) => {
    setDays(value);
    if (startDate) setEndDate(addDays(startDate, Math.max(0, value - 1)));
  };

  const onStartDateChange = (value: string) => {
    setStartDate(value);
    setEndDate(addDays(value, Math.max(0, days - 1)));
  };

  const onEndDateChange = (value: string) => {
    setEndDate(value);
    if (startDate) {
      const d = diffDays(startDate, value);
      if (d !== null && d >= 0 && d < 30) {
        setDays(d + 1);
      }
    }
  };

  const submit = () => {
    setError("");
    if (!from || !to || !tripTheme) {
      setError("Заполните города и тему маршрута.");
      return;
    }
    if (from === to) {
      setError("Город отправления и назначения должны отличаться.");
      return;
    }
    if (!startDate || !endDate) {
      setError("Выберите дату начала и окончания путешествия.");
      return;
    }
    if (!isEndAfterStart(startDate, endDate)) {
      setError("Дата окончания должна быть не раньше даты начала.");
      return;
    }
    const rangeDays = diffDays(startDate, endDate);
    if (rangeDays !== null && rangeDays > 29) {
      setError("Пока можно выбрать период до 30 дней.");
      return;
    }

    const route = findRoute({ from, to, theme: tripTheme });
    if (!route) {
      setError("Для выбранных городов пока нет готового маршрута. Попробуйте другую пару городов/тему.");
      return;
    }

    router.push({
      pathname: "/route/[id]",
      params: {
        id: route.id,
        from,
        to,
        theme: tripTheme,
        days: String(days),
        startDate,
        endDate,
        transport,
      },
    });
  };

  return (
    <ScrollView style={commonStyles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.kicker}>DISCOVER BELARUS</Text>
      <Text style={commonStyles.title}>Соберите маршрут</Text>
      <Text style={commonStyles.subtitle}>
        Выберите города, даты и параметры поездки. После этого откроется готовый маршрут с точками, который можно сохранить как проект.
      </Text>

      <View style={styles.card}>
        <SelectField label="Город отправления (А)" placeholder="Выберите город" value={from} options={cities} onChange={setFrom} />
        <SelectField label="Город назначения (Б)" placeholder="Выберите город" value={to} options={cities} onChange={setTo} />
        <SelectField label="Тема маршрута" placeholder="Выберите тему" value={tripTheme} options={themes} onChange={setTripTheme} />
        <SelectField
          label="Количество дней"
          placeholder="Выберите количество дней"
          value={days}
          options={DAY_OPTIONS}
          onChange={onDaysChange}
          formatValue={(v) => `${v} ${v === 1 ? "день" : v < 5 ? "дня" : "дней"}`}
        />
        <DateField label="Дата начала путешествия" value={startDate} onChange={onStartDateChange} />
        <DateField label="Дата окончания путешествия" value={endDate} onChange={onEndDateChange} />
        <SelectField label="Транспорт" placeholder="Выберите транспорт" value={transport} options={TRANSPORT_OPTIONS} onChange={setTransport} />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable style={styles.button} onPress={submit}>
          <Text style={styles.buttonText}>Показать маршрут</Text>
        </Pressable>
      </View>

      <View style={styles.note}>
        <Text style={styles.noteTitle}>Как это работает</Text>
        <Text style={styles.noteText}>
          Приложение подберёт готовый маршрут с остановками. В маршруте можно отметить посещённые места и сохранить поездку как проект.
        </Text>
        <Pressable style={styles.prototypeLink} onPress={() => router.push("/prototype-b")}>
          <Text style={styles.prototypeLinkText}>Открыть прототип варианта B (без APK)</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 40 },
  kicker: { color: theme.colors.primary, fontWeight: "800", fontSize: 12, letterSpacing: 1.5, marginBottom: 8 },
  card: {
    backgroundColor: theme.colors.surfaceAlt,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  button: {
    marginTop: 6,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonText: { color: theme.colors.primaryText, fontSize: 16, fontWeight: "700" },
  error: { color: theme.colors.danger, marginBottom: 10, lineHeight: 20 },
  note: {
    marginTop: theme.spacing.md,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  noteTitle: { color: theme.colors.text, fontWeight: "700", marginBottom: 4 },
  noteText: { color: theme.colors.mutedText, lineHeight: 20 },
  prototypeLink: { marginTop: 12, paddingVertical: 10 },
  prototypeLinkText: { color: theme.colors.primary, fontWeight: "700" },
});
