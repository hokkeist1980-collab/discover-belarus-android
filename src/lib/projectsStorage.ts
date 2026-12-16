import AsyncStorage from "@react-native-async-storage/async-storage";
import type { TripProject } from "../types/travel";

const KEY = "discover-belarus.projects.v1";

export async function loadProjects(): Promise<TripProject[]> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed as TripProject[];
  } catch {
    return [];
  }
}

export async function saveProjects(projects: TripProject[]): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(projects));
}

export async function upsertProject(project: TripProject): Promise<TripProject[]> {
  const projects = await loadProjects();
  const idx = projects.findIndex((p) => p.id === project.id);
  const next = [...projects];
  if (idx >= 0) next[idx] = project;
  else next.unshift(project);
  await saveProjects(next);
  return next;
}

export async function deleteProject(projectId: string): Promise<TripProject[]> {
  const projects = await loadProjects();
  const next = projects.filter((p) => p.id !== projectId);
  await saveProjects(next);
  return next;
}

export async function getProjectById(projectId: string): Promise<TripProject | undefined> {
  const projects = await loadProjects();
  return projects.find((p) => p.id === projectId);
}

export function makeProjectId(): string {
  return `p_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}
