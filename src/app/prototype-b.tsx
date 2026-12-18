import React, { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../theme/theme";
import { ROUTES } from "../data/routes";

const FILTERS = ["Все", "Замки", "История", "Природа", "Микс"] as const;

export default function PrototypeBScreen() {
  const [active, setActive] = useState<(typeof FILTERS)[number]>("Все");
  const [checked, setChecked] = useState<string[]>(["nesvizh-palace", "mir-castle"]);

  const routes = useMemo(() => {
    if (active === "Все") return ROUTES;
    const map: Record<string, string> = { "Замки": "замки", "История": "история", "Природа": "природа", "Микс": "микс" };
    return ROUTES.filter((r) => r.theme === map[active]);
  }, [active]);

  const featured = routes[0] ?? ROUTES[0];
  const progress = Math.round((checked.length / featured.stops.length) * 100);

  const toggle = (id: string) => setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <SafeAreaView style={styles.safe} edges={["bottom"]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.kicker}>VARIANT B • MAP & ROUTE PLANNER</Text>
        <Text style={styles.title}>Планировщик маршрута</Text>
        <Text style={styles.subtitle}>Концепт-прототип (без APK): фильтры, карта-заглушка, карточка маршрута и прогресс по остановкам.</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Параметры поездки</Text>
          <View style={styles.grid}>
            <Field label="Откуда" value="Минск" />
            <Field label="Куда" value="Брест" />
            <Field label="Даты" value="18–19 мая 2026" />
            <Field label="Транспорт" value="Авто" />
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
          {FILTERS.map((f) => (
            <Pressable key={f} onPress={() => setActive(f)} style={[styles.chip, active === f && styles.chipOn]}>
              <Text style={[styles.chipText, active === f && styles.chipTextOn]}>{f}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.map}>
          <View style={[styles.pin, { left: "18%", top: "58%" }]} />
          <View style={[styles.pin, { left: "42%", top: "44%", backgroundColor: "#F2C66D" }]} />
          <View style={[styles.pin, { left: "62%", top: "48%" }]} />
          <View style={[styles.pin, { left: "78%", top: "34%" }]} />
          <View style={styles.line} />
          <View style={styles.mapLabel}><Text style={styles.mapLabelText}>Карта маршрута • заглушка</Text></View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>{featured.title}</Text>
          <Text style={styles.meta}>{featured.summary}</Text>
          <View style={styles.metrics}>
            <Metric text={`${featured.durationSuggestionDays} дня`} />
            <Metric text={`${featured.distanceKm} км`} />
            <Metric text={`${featured.stops.length} остановки`} />
            <Metric text={featured.transportOptions[0]} />
          </View>
          <View style={styles.why}><Text style={styles.whyText}><Text style={{ fontWeight: "800" }}>Почему подходит: </Text>совпали города, тема и длительность поездки (демо-логика).</Text></View>
        </View>

        <View style={styles.card}>
          <View style={styles.progressRow}><Text style={styles.cardTitle}>Прогресс поездки</Text><Text style={styles.progressValue}>{checked.filter((id) => featured.stops.some((s) => s.id === id)).length}/{featured.stops.length}</Text></View>
          <View style={styles.bar}><View style={[styles.barFill, { width: `${progress}%` }]} /></View>
          {featured.stops.map((stop, i) => {
            const on = checked.includes(stop.id);
            return (
              <Pressable key={stop.id} style={styles.stop} onPress={() => toggle(stop.id)}>
                <View style={[styles.check, on && styles.checkOn]}><Text style={styles.checkText}>{on ? "✓" : ""}</Text></View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.stopName}>{i + 1}. {stop.name}</Text>
                  <Text style={styles.stopDesc}>{stop.city} • {stop.tip ?? stop.description}</Text>
                </View>
              </Pressable>
            );
          })}
          <View style={styles.next}><Text style={styles.nextText}><Text style={{ fontWeight: "800" }}>Следующий шаг: </Text>откройте ближайшую непосещённую остановку и постройте к ней маршрут в навигаторе (будущее улучшение).</Text></View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return <View style={styles.field}><Text style={styles.fieldLabel}>{label}</Text><Text style={styles.fieldValue}>{value}</Text></View>;
}
function Metric({ text }: { text: string }) {
  return <View style={styles.metric}><Text style={styles.metricText}>{text}</Text></View>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F5F7F6" },
  content: { padding: 16, paddingBottom: 40 },
  kicker: { color: "#1F6A5A", fontWeight: "800", fontSize: 11, letterSpacing: 1.2, marginBottom: 6 },
  title: { fontSize: 30, fontWeight: "800", color: "#172321", marginBottom: 6 },
  subtitle: { color: "#5F6F6B", lineHeight: 20, marginBottom: 14 },
  card: { backgroundColor: "#fff", borderRadius: 20, padding: 14, borderWidth: 1, borderColor: "#D9E3DF", marginBottom: 12 },
  cardTitle: { fontSize: 17, fontWeight: "800", color: "#172321", marginBottom: 8 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  field: { width: "48%", backgroundColor: "#F8FAF9", borderWidth: 1, borderColor: "#D9E3DF", borderRadius: 12, padding: 10 },
  fieldLabel: { fontSize: 11, color: "#6B7A76", marginBottom: 4, fontWeight: "600" },
  fieldValue: { fontSize: 14, color: "#172321", fontWeight: "700" },
  chip: { paddingVertical: 9, paddingHorizontal: 12, backgroundColor: "#fff", borderWidth: 1, borderColor: "#D9E3DF", borderRadius: 999, marginRight: 8 },
  chipOn: { backgroundColor: "#1F6A5A", borderColor: "#1F6A5A" },
  chipText: { color: "#556664", fontWeight: "700", fontSize: 12 },
  chipTextOn: { color: "#fff" },
  map: { height: 170, borderRadius: 18, backgroundColor: "#DFEAE6", borderWidth: 1, borderColor: "#CFE0DA", marginBottom: 12, overflow: "hidden" },
  line: { position: "absolute", left: "20%", top: "56%", width: "60%", height: 3, backgroundColor: "rgba(31,106,90,0.55)", transform: [{ rotate: "-10deg" }] },
  pin: { position: "absolute", width: 14, height: 14, borderRadius: 7, backgroundColor: "#1F6A5A", borderWidth: 3, borderColor: "#fff" },
  mapLabel: { position: "absolute", left: 12, bottom: 12, backgroundColor: "rgba(255,255,255,0.94)", paddingHorizontal: 10, paddingVertical: 8, borderRadius: 10 },
  mapLabelText: { fontSize: 12, fontWeight: "700", color: "#32524B" },
  meta: { color: "#5F6F6B", lineHeight: 20, marginBottom: 10 },
  metrics: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  metric: { backgroundColor: "#F4F8F7", borderWidth: 1, borderColor: "#D9E3DF", paddingVertical: 7, paddingHorizontal: 9, borderRadius: 10 },
  metricText: { fontSize: 12, fontWeight: "700", color: "#445A56" },
  why: { marginTop: 10, backgroundColor: "#E6F2EE", borderRadius: 12, padding: 10 },
  whyText: { color: "#28554C", lineHeight: 19, fontSize: 13 },
  progressRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  progressValue: { color: "#1F6A5A", fontWeight: "800" },
  bar: { height: 10, backgroundColor: "#E4ECE9", borderRadius: 999, overflow: "hidden", marginBottom: 10 },
  barFill: { height: "100%", backgroundColor: "#1F6A5A" },
  stop: { flexDirection: "row", gap: 10, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#EDF1EF" },
  check: { width: 24, height: 24, borderRadius: 8, borderWidth: 2, borderColor: "#B9C9C4", alignItems: "center", justifyContent: "center", marginTop: 2 },
  checkOn: { backgroundColor: "#1F6A5A", borderColor: "#1F6A5A" },
  checkText: { color: "#fff", fontWeight: "800", fontSize: 13 },
  stopName: { color: "#172321", fontWeight: "700", marginBottom: 2 },
  stopDesc: { color: "#5F6F6B", fontSize: 13, lineHeight: 18 },
  next: { marginTop: 10, backgroundColor: "#FFF7DD", borderWidth: 1, borderColor: "#F0DEA8", padding: 12, borderRadius: 14 },
  nextText: { color: "#6A561F", lineHeight: 19, fontSize: 13 },
});