import React, { useEffect, useMemo, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../../theme/theme";
import { paletteDustyBlue as P } from "../../theme/colors";
import { getRouteById } from "../../lib/routeMatching";
import { formatDateRu } from "../../lib/date";
import { getProjectById, makeProjectId, upsertProject } from "../../lib/projectsStorage";
import type { City, RouteTheme, TransportMode, TripProject } from "../../types/travel";

function asString(v: string | string[] | undefined): string {
  return Array.isArray(v) ? v[0] ?? "" : v ?? "";
}

export default function RouteDetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const routeId = asString(params.id);
  const projectId = asString(params.projectId);

  const route = useMemo(() => getRouteById(routeId), [routeId]);
  const [projectName, setProjectName] = useState("");
  const [checkedStopIds, setCheckedStopIds] = useState<string[]>([]);
  const [loadedProject, setLoadedProject] = useState<TripProject | null>(null);
  const [saving, setSaving] = useState(false);

  const draft = useMemo(() => {
    if (loadedProject) return loadedProject.draft;
    return {
      from: (asString(params.from) as City) || route?.from || "Минск",
      to: (asString(params.to) as City) || route?.to || "Брест",
      theme: (asString(params.theme) as RouteTheme) || route?.theme || "микс",
      days: Number(asString(params.days) || route?.durationSuggestionDays || 1),
      startDate: asString(params.startDate),
      endDate: asString(params.endDate),
      transport: (asString(params.transport) as TransportMode) || route?.transportOptions[0] || "авто",
    };
  }, [loadedProject, params, route]);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      if (!projectId) return;
      const p = await getProjectById(projectId);
      if (!alive || !p) return;
      setLoadedProject(p);
      setProjectName(p.name);
      setCheckedStopIds(p.checkedStopIds);
    };
    void load();
    return () => {
      alive = false;
    };
  }, [projectId]);

  useEffect(() => {
    if (!projectId && route && !projectName) {
      setProjectName(`${route.from} — ${route.to}`);
    }
  }, [projectId, route, projectName]);

  const toggleStop = (stopId: string) => {
    setCheckedStopIds((prev) => (prev.includes(stopId) ? prev.filter((id) => id !== stopId) : [...prev, stopId]));
  };

  const onSave = async () => {
    if (!route) return;
    const name = projectName.trim();
    if (!name) {
      Alert.alert("Название проекта", "Введите название проекта, чтобы сохранить путешествие.");
      return;
    }
    setSaving(true);
    try {
      const now = new Date().toISOString();
      const project: TripProject = {
        id: loadedProject?.id || projectId || makeProjectId(),
        name,
        routeId: route.id,
        draft,
        checkedStopIds,
        createdAt: loadedProject?.createdAt || now,
        updatedAt: now,
      };
      await upsertProject(project);
      setLoadedProject(project);
      Alert.alert("Сохранено", "Путешествие сохранено как проект.", [
        { text: "Открыть проекты", onPress: () => router.replace("/(tabs)/projects") },
        { text: "Остаться", style: "cancel" },
      ]);
    } catch {
      Alert.alert("Ошибка", "Не удалось сохранить проект.");
    } finally {
      setSaving(false);
    }
  };

  if (!route) {
    return (
      <SafeAreaView style={styles.safe} edges={["bottom"]}>
        <View style={styles.screen}>
          <Text style={styles.title}>Маршрут не найден</Text>
          <Text style={styles.subtitle}>Вернитесь на главный экран и выберите другой маршрут.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const progress = route.stops.length > 0 ? Math.round((checkedStopIds.length / route.stops.length) * 100) : 0;

  return (
    <SafeAreaView style={styles.safe} edges={["bottom"]}>
      <Stack.Screen options={{ headerStyle: { backgroundColor: P.surface }, headerTintColor: P.text }} />
      <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.kicker}>ГОТОВЫЙ МАРШРУТ</Text>
        <Text style={styles.title}>{route.title}</Text>
        <Text style={styles.subtitle}>{route.summary}</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Параметры путешествия</Text>
          <InfoRow label="Маршрут" value={`${draft.from} → ${draft.to}`} />
          <InfoRow label="Тема" value={draft.theme} />
          <InfoRow label="Дней" value={String(draft.days)} />
          <InfoRow label="Даты" value={draft.startDate && draft.endDate ? `${formatDateRu(draft.startDate)} — ${formatDateRu(draft.endDate)}` : "Не выбраны"} />
          <InfoRow label="Транспорт" value={draft.transport} />
          <InfoRow label="Дистанция (примерно)" value={`${route.distanceKm} км`} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Точки маршрута</Text>
          <Text style={styles.progressText}>Отмечено: {checkedStopIds.length} из {route.stops.length} ({progress}%)</Text>
          {route.stops.map((stop, index) => {
            const checked = checkedStopIds.includes(stop.id);
            return (
              <Pressable key={stop.id} style={[styles.stop, checked && styles.stopChecked]} onPress={() => toggleStop(stop.id)}>
                <View style={styles.stopHeader}>
                  <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
                    <Text style={styles.checkboxText}>{checked ? "✓" : ""}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.stopIndex}>Остановка {index + 1} • {stop.city}</Text>
                    <Text style={styles.stopName}>{stop.name}</Text>
                  </View>
                </View>
                <Text style={styles.stopDesc}>{stop.description}</Text>
                {stop.tip ? <Text style={styles.stopTip}>Совет: {stop.tip}</Text> : null}
              </Pressable>
            );
          })}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Сохранить как проект</Text>
          <Text style={styles.label}>Название проекта</Text>
          <TextInput
            style={styles.input}
            value={projectName}
            onChangeText={setProjectName}
            placeholder="Например: Поездка в Брест на майские"
            placeholderTextColor={theme.colors.mutedText}
          />
          <Pressable style={[styles.button, saving && styles.buttonDisabled]} onPress={onSave} disabled={saving}>
            <Text style={styles.buttonText}>{saving ? "Сохраняем..." : "Сохранить проект"}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: P.background },
  screen: { flex: 1, backgroundColor: P.background, paddingHorizontal: theme.spacing.md, paddingTop: theme.spacing.lg },
  content: { paddingBottom: 40 },
  kicker: { color: P.primary, fontWeight: "800", fontSize: 12, letterSpacing: 1.5, marginBottom: 8 },
  title: { fontSize: 30, fontWeight: "800", color: P.text, marginBottom: 6 },
  subtitle: { fontSize: 15, color: P.mutedText, marginBottom: theme.spacing.lg, lineHeight: 21 },
  card: {
    backgroundColor: P.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: P.border,
    marginBottom: theme.spacing.md,
  },
  cardTitle: { fontSize: 18, fontWeight: "700", color: P.text, marginBottom: 10 },
  infoRow: { flexDirection: "row", justifyContent: "space-between", gap: 12, paddingVertical: 6 },
  infoLabel: { color: P.mutedText, flex: 1 },
  infoValue: { color: P.text, fontWeight: "600", flex: 1, textAlign: "right" },
  progressText: { color: P.primary, fontWeight: "600", marginBottom: 10 },
  stop: {
    borderWidth: 1,
    borderColor: P.border,
    borderRadius: theme.radius.md,
    padding: 12,
    marginBottom: 10,
    backgroundColor: P.surfaceAlt,
  },
  stopChecked: { borderColor: P.primary, backgroundColor: P.accent },
  stopHeader: { flexDirection: "row", gap: 10, alignItems: "flex-start" },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: P.border,
    backgroundColor: P.surface,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  checkboxChecked: { backgroundColor: P.primary, borderColor: P.primary },
  checkboxText: { color: P.primaryText, fontWeight: "800", fontSize: 13 },
  stopIndex: { color: P.mutedText, fontSize: 12, marginBottom: 2 },
  stopName: { color: P.text, fontSize: 16, fontWeight: "700", marginBottom: 6 },
  stopDesc: { color: P.text, lineHeight: 20 },
  stopTip: { color: P.mutedText, marginTop: 6, lineHeight: 19, fontStyle: "italic" },
  label: { fontSize: 14, fontWeight: "600", color: P.text, marginBottom: 6 },
  input: {
    backgroundColor: P.surfaceAlt,
    borderWidth: 1,
    borderColor: P.border,
    borderRadius: theme.radius.sm,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: P.text,
    marginBottom: 12,
  },
  button: { backgroundColor: P.primary, borderRadius: theme.radius.sm, paddingVertical: 14, alignItems: "center" },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: P.primaryText, fontSize: 16, fontWeight: "700" },
});
