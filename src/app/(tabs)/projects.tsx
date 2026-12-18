import React, { useCallback, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { theme } from "../../theme/theme";
import { paletteBlushSand as P } from "../../theme/colors";
import { deleteProject, loadProjects } from "../../lib/projectsStorage";
import { getRouteById } from "../../lib/routeMatching";
import { formatDateRu } from "../../lib/date";
import type { TripProject } from "../../types/travel";

export default function ProjectsScreen() {
  const router = useRouter();
  const [projects, setProjects] = useState<TripProject[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const items = await loadProjects();
      setProjects(items);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void refresh();
    }, [refresh]),
  );

  const onOpen = (project: TripProject) => {
    router.push({
      pathname: "/route/[id]",
      params: { id: project.routeId, projectId: project.id },
    });
  };

  const onDelete = (project: TripProject) => {
    Alert.alert("Удалить проект?", `Проект "${project.name}" будет удалён с этого устройства.`, [
      { text: "Отмена", style: "cancel" },
      {
        text: "Удалить",
        style: "destructive",
        onPress: async () => {
          const next = await deleteProject(project.id);
          setProjects(next);
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.kicker}>МОИ ПУТЕШЕСТВИЯ</Text>
      <Text style={styles.title}>Проекты</Text>
      <Text style={styles.subtitle}>Сохранённые маршруты и прогресс по поездкам.</Text>

      {loading ? <Text style={styles.muted}>Загрузка...</Text> : null}

      {!loading && projects.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Пока нет проектов</Text>
          <Text style={styles.emptyText}>Соберите маршрут на первой вкладке и сохраните его как проект.</Text>
          <Pressable style={styles.button} onPress={() => router.push("/(tabs)")}>
            <Text style={styles.buttonText}>Перейти к подбору маршрута</Text>
          </Pressable>
        </View>
      ) : null}

      {projects.map((project) => {
        const route = getRouteById(project.routeId);
        const stopsCount = route?.stops.length ?? 0;
        const done = project.checkedStopIds.length;
        const progress = stopsCount > 0 ? Math.round((done / stopsCount) * 100) : 0;
        return (
          <View key={project.id} style={styles.card}>
            <Pressable onPress={() => onOpen(project)}>
              <Text style={styles.cardTitle}>{project.name}</Text>
              <Text style={styles.cardMeta}>
                {project.draft.from} → {project.draft.to}
              </Text>
              <Text style={styles.cardMeta}>
                {project.draft.startDate && project.draft.endDate
                  ? `${formatDateRu(project.draft.startDate)} — ${formatDateRu(project.draft.endDate)}`
                  : "Даты не заданы"}
              </Text>
              <Text style={styles.progress}>Прогресс: {done}/{stopsCount} ({progress}%)</Text>
            </Pressable>
            <View style={styles.actions}>
              <Pressable style={[styles.smallBtn, styles.openBtn]} onPress={() => onOpen(project)}>
                <Text style={styles.openBtnText}>Открыть</Text>
              </Pressable>
              <Pressable style={[styles.smallBtn, styles.deleteBtn]} onPress={() => onDelete(project)}>
                <Text style={styles.deleteBtnText}>Удалить</Text>
              </Pressable>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: P.background, paddingHorizontal: theme.spacing.md, paddingTop: theme.spacing.lg },
  content: { paddingBottom: 40 },
  kicker: { color: P.primary, fontWeight: "800", fontSize: 12, letterSpacing: 1.5, marginBottom: 8 },
  title: { fontSize: 30, fontWeight: "800", color: P.text, marginBottom: 6 },
  subtitle: { fontSize: 15, color: P.mutedText, marginBottom: theme.spacing.lg, lineHeight: 21 },
  muted: { color: P.mutedText },
  empty: {
    backgroundColor: P.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: P.border,
  },
  emptyTitle: { color: P.text, fontSize: 18, fontWeight: "700", marginBottom: 6 },
  emptyText: { color: P.mutedText, lineHeight: 20, marginBottom: 14 },
  button: { backgroundColor: P.primary, borderRadius: theme.radius.sm, paddingVertical: 14, alignItems: "center" },
  buttonText: { color: P.primaryText, fontWeight: "700" },
  card: {
    backgroundColor: P.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: P.border,
    marginBottom: theme.spacing.md,
  },
  cardTitle: { fontSize: 18, fontWeight: "700", color: P.text, marginBottom: 6 },
  cardMeta: { color: P.mutedText, marginBottom: 2 },
  progress: { color: P.primary, fontWeight: "700", marginTop: 8 },
  actions: { flexDirection: "row", gap: 10, marginTop: 12 },
  smallBtn: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 10 },
  openBtn: { backgroundColor: P.primary },
  openBtnText: { color: P.primaryText, fontWeight: "700" },
  deleteBtn: { backgroundColor: P.surfaceAlt, borderWidth: 1, borderColor: P.border },
  deleteBtnText: { color: P.danger, fontWeight: "700" },
});
