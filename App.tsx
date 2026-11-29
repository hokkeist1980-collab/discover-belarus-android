import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  TextInput,
  Pressable,
  StyleSheet,
  StatusBar,
} from "react-native";

type Place = {
  name: string;
  region: string;
  type: string;
  info: string;
  emoji: string;
};

const places: Place[] = [
  {
    name: "Мирский замок",
    region: "Гродненская область",
    type: "Замки",
    emoji: "🏰",
    info: "Готический замок XVI века и объект Всемирного наследия ЮНЕСКО. Идеален для неспешной прогулки и красивых кадров.",
  },
  {
    name: "Несвижский дворец",
    region: "Минская область",
    type: "Замки",
    emoji: "🏛️",
    info: "Дворцово-парковый ансамбль рода Радзивиллов: залы, парки и атмосфера старинной Европы рядом с Минском.",
  },
  {
    name: "Беловежская пуща",
    region: "Брестская область",
    type: "Природа",
    emoji: "🌲",
    info: "Древний лес и дом европейского зубра. Свежий воздух, тропы и ощущение настоящей дикой природы.",
  },
  {
    name: "Брестская крепость",
    region: "Брест",
    type: "История",
    emoji: "🕊️",
    info: "Мемориальный комплекс о мужестве и памяти. Место, которое стоит увидеть каждому путешественнику по Беларуси.",
  },
  {
    name: "Полоцк",
    region: "Витебская область",
    type: "История",
    emoji: "⛪",
    info: "Один из древнейших городов Беларуси с богатой культурой, набережной и уютной исторической атмосферой.",
  },
];

const tabs = ["Главная", "Каталог", "Маршруты", "Избранное", "Профиль"] as const;

export default function App() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Главная");
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Все");
  const [fav, setFav] = useState<string[]>([]);
  const [selected, setSelected] = useState<Place | null>(null);

  const shown = places.filter(
    (p) =>
      (cat === "Все" || p.type === cat) &&
      (p.name + p.region + p.type).toLowerCase().includes(q.trim().toLowerCase())
  );

  const toggleFav = (name: string) => {
    setFav((a) => (a.includes(name) ? a.filter((x) => x !== name) : [...a, name]));
  };

  const TypeBadge = ({ type }: { type: string }) => (
    <View style={[styles.badge, type === "Замки" ? styles.badgeCastle : type === "Природа" ? styles.badgeNature : styles.badgeHistory]}>
      <Text style={styles.badgeText}>{type}</Text>
    </View>
  );

  const PlaceCard = ({ p }: { p: Place }) => {
    const isFav = fav.includes(p.name);
    return (
      <Pressable
        onPress={() => setSelected(p)}
        style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      >
        <View style={styles.cardTopRow}>
          <View style={styles.cardIconWrap}>
            <Text style={styles.cardEmoji}>{p.emoji}</Text>
          </View>
          <Pressable
            onPress={() => toggleFav(p.name)}
            hitSlop={10}
            style={[styles.favBtn, isFav && styles.favBtnActive]}
          >
            <Text style={[styles.favBtnText, isFav && styles.favBtnTextActive]}>
              {isFav ? "♥" : "♡"}
            </Text>
          </Pressable>
        </View>
        <Text style={styles.cardTitle}>{p.name}</Text>
        <Text style={styles.cardRegion}>{p.region}</Text>
        <View style={styles.cardFooter}>
          <TypeBadge type={p.type} />
          <Text style={styles.cardMore}>Подробнее →</Text>
        </View>
      </Pressable>
    );
  };

  if (selected) {
    const isFav = fav.includes(selected.name);
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="light-content" />
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.detailHero}>
            <Pressable onPress={() => setSelected(null)} style={styles.backBtn}>
              <Text style={styles.backBtnText}>‹ Назад</Text>
            </Pressable>
            <Text style={styles.detailEmoji}>{selected.emoji}</Text>
            <Text style={styles.detailKicker}>DISCOVER BELARUS</Text>
            <Text style={styles.detailTitle}>{selected.name}</Text>
            <Text style={styles.detailRegion}>{selected.region}</Text>
          </View>
          <View style={styles.detailBody}>
            <View style={styles.detailMetaRow}>
              <TypeBadge type={selected.type} />
            </View>
            <Text style={styles.detailInfo}>{selected.info}</Text>
            <View style={styles.tipBox}>
              <Text style={styles.tipTitle}>Перед поездкой</Text>
              <Text style={styles.tipText}>
                Уточните часы работы и условия посещения на официальных ресурсах места.
              </Text>
            </View>
            <Pressable
              onPress={() => toggleFav(selected.name)}
              style={[styles.primaryBtn, isFav && styles.primaryBtnActive]}
            >
              <Text style={[styles.primaryBtnText, isFav && styles.primaryBtnTextActive]}>
                {isFav ? "♥ В избранном" : "♡ Добавить в избранное"}
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brandTop}>DISCOVER</Text>
            <Text style={styles.brandBottom}>BELARUS</Text>
          </View>
          <View style={styles.headerPill}>
            <Text style={styles.headerPillText}>MVP</Text>
          </View>
        </View>
        <Text style={styles.tagline}>Открой свою Беларусь</Text>

        {tab === "Главная" && (
          <>
            <View style={styles.hero}>
              <View style={styles.heroAccent} />
              <Text style={styles.heroKicker}>ПУТЕШЕСТВУЙ БЛИЖЕ</Text>
              <Text style={styles.heroTitle}>Беларусь{"\n"}начинается здесь</Text>
              <Text style={styles.heroSub}>
                Истории, природа и уютные маршруты для новых открытий в любое время года.
              </Text>
              <Pressable style={styles.heroBtn} onPress={() => setTab("Каталог")}>
                <Text style={styles.heroBtnText}>Исследовать места</Text>
                <Text style={styles.heroBtnArrow}>→</Text>
              </Pressable>
            </View>

            <Text style={styles.sectionTitle}>Открой по интересам</Text>
            <View style={styles.chipsRow}>
              {["Замки", "Природа", "История"].map((c) => (
                <Pressable
                  key={c}
                  style={styles.chip}
                  onPress={() => {
                    setCat(c);
                    setTab("Каталог");
                  }}
                >
                  <Text style={styles.chipText}>{c}</Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>Популярные места</Text>
              <Pressable onPress={() => setTab("Каталог")}>
                <Text style={styles.sectionLink}>Все места →</Text>
              </Pressable>
            </View>
            {places.slice(0, 3).map((p) => (
              <PlaceCard key={p.name} p={p} />
            ))}
          </>
        )}

        {tab === "Каталог" && (
          <>
            <Text style={styles.screenTitle}>Исследовать</Text>
            <Text style={styles.screenSubtitle}>Найдите место по названию или региону</Text>
            <TextInput
              style={styles.search}
              placeholder="Например: Мир, Брест, замки…"
              placeholderTextColor="#8A948C"
              value={q}
              onChangeText={setQ}
            />
            <View style={styles.chipsRow}>
              {["Все", "Замки", "Природа", "История"].map((c) => (
                <Pressable
                  key={c}
                  style={[styles.chip, cat === c && styles.chipActive]}
                  onPress={() => setCat(c)}
                >
                  <Text style={[styles.chipText, cat === c && styles.chipTextActive]}>{c}</Text>
                </Pressable>
              ))}
            </View>
            {shown.length === 0 ? (
              <View style={styles.emptyBox}>
                <Text style={styles.emptyEmoji}>🔎</Text>
                <Text style={styles.emptyTitle}>Ничего не найдено</Text>
                <Text style={styles.emptyText}>Попробуйте изменить запрос или фильтр.</Text>
              </View>
            ) : (
              shown.map((p) => <PlaceCard key={p.name} p={p} />)
            )}
          </>
        )}

        {tab === "Маршруты" && (
          <>
            <Text style={styles.screenTitle}>Маршруты</Text>
            <Text style={styles.screenSubtitle}>Готовые идеи для выхода в выходные</Text>
            <View style={styles.routeCard}>
              <Text style={styles.routeTag}>ПОПУЛЯРНЫЙ МАРШРУТ</Text>
              <Text style={styles.routeTitle}>Замки Беларуси</Text>
              <Text style={styles.routeDesc}>Минск → Мир → Несвиж</Text>
              <View style={styles.routeMetaRow}>
                <View style={styles.routeMetaPill}>
                  <Text style={styles.routeMetaText}>🚗 2 дня</Text>
                </View>
                <View style={styles.routeMetaPill}>
                  <Text style={styles.routeMetaText}>~250 км</Text>
                </View>
              </View>
            </View>
            <Text style={styles.sectionTitle}>Точки маршрута</Text>
            {places.slice(0, 2).map((p) => (
              <PlaceCard key={p.name} p={p} />
            ))}
          </>
        )}

        {tab === "Избранное" && (
          <>
            <Text style={styles.screenTitle}>Избранное</Text>
            <Text style={styles.screenSubtitle}>Места, которые вы сохранили</Text>
            {places.filter((p) => fav.includes(p.name)).length === 0 ? (
              <View style={styles.emptyBox}>
                <Text style={styles.emptyEmoji}>♡</Text>
                <Text style={styles.emptyTitle}>Пока пусто</Text>
                <Text style={styles.emptyText}>Сохраняйте места сердечком — они появятся здесь.</Text>
              </View>
            ) : (
              places.filter((p) => fav.includes(p.name)).map((p) => <PlaceCard key={p.name} p={p} />)
            )}
          </>
        )}

        {tab === "Профиль" && (
          <>
            <Text style={styles.screenTitle}>Профиль</Text>
            <View style={styles.profileCard}>
              <Text style={styles.profileName}>DISCOVER BELARUS</Text>
              <Text style={styles.profileMeta}>Версия приложения: MVP 0.1</Text>
              <Text style={styles.profileMeta}>Язык: Русский</Text>
              <Text style={styles.profileHint}>
                Здесь позже появятся настройки, язык и ваши поездки.
              </Text>
            </View>
          </>
        )}
      </ScrollView>

      <View style={styles.nav}>
        {tabs.map((t) => {
          const active = tab === t;
          return (
            <Pressable key={t} onPress={() => { setTab(t); setSelected(null); }} style={styles.navItem}>
              <Text style={[styles.navText, active && styles.navTextActive]}>{t}</Text>
              {active && <View style={styles.navDot} />}
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F4F6F1" },
  scrollContent: { paddingBottom: 28 },
  header: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 4,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  brandTop: { fontSize: 12, fontWeight: "800", letterSpacing: 3, color: "#6B7C6E" },
  brandBottom: { fontSize: 30, fontWeight: "900", letterSpacing: 1, color: "#173D2A", marginTop: -2 },
  headerPill: {
    backgroundColor: "#DCE9DE",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    marginTop: 6,
  },
  headerPillText: { color: "#2E6B45", fontSize: 11, fontWeight: "800", letterSpacing: 0.5 },
  tagline: { paddingHorizontal: 20, color: "#5E6D61", fontSize: 14, marginBottom: 14 },
  hero: {
    marginHorizontal: 16,
    borderRadius: 28,
    backgroundColor: "#184F35",
    padding: 24,
    overflow: "hidden",
    minHeight: 280,
    justifyContent: "flex-end",
  },
  heroAccent: {
    position: "absolute",
    top: -40,
    right: -30,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  heroKicker: { color: "#B8D9C1", fontSize: 11, fontWeight: "800", letterSpacing: 2 },
  heroTitle: { color: "#FFFFFF", fontSize: 34, lineHeight: 40, fontWeight: "900", marginTop: 10 },
  heroSub: { color: "#DCEEE0", fontSize: 15, lineHeight: 22, marginTop: 12, maxWidth: "92%" },
  heroBtn: {
    marginTop: 20,
    alignSelf: "flex-start",
    backgroundColor: "#F2F7EE",
    borderRadius: 16,
    paddingVertical: 13,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  heroBtnText: { color: "#184F35", fontWeight: "800", fontSize: 14 },
  heroBtnArrow: { color: "#184F35", fontWeight: "900", fontSize: 16 },
  sectionTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: "#1B2E22",
    marginHorizontal: 20,
    marginTop: 28,
    marginBottom: 14,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginRight: 20,
  },
  sectionLink: { color: "#2E6B45", fontWeight: "700", fontSize: 13, marginTop: 28 },
  chipsRow: { flexDirection: "row", flexWrap: "wrap", gap: 10, paddingHorizontal: 20, marginBottom: 6 },
  chip: {
    backgroundColor: "#E6EBE3",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
  },
  chipActive: { backgroundColor: "#184F35" },
  chipText: { color: "#3F4F43", fontWeight: "600", fontSize: 13 },
  chipTextActive: { color: "#FFFFFF" },
  card: {
    marginHorizontal: 16,
    marginTop: 14,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E4E9E0",
    shadowColor: "#1B2E22",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  cardPressed: { transform: [{ scale: 0.985 }], opacity: 0.96 },
  cardTopRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  cardIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: "#EEF4EA",
    alignItems: "center",
    justifyContent: "center",
  },
  cardEmoji: { fontSize: 22 },
  favBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F4F6F1",
    alignItems: "center",
    justifyContent: "center",
  },
  favBtnActive: { backgroundColor: "#FDECEC" },
  favBtnText: { fontSize: 20, color: "#8A9490" },
  favBtnTextActive: { color: "#D85A4F" },
  cardTitle: { fontSize: 20, fontWeight: "800", color: "#1A2D22", marginTop: 14, lineHeight: 26 },
  cardRegion: { color: "#6A786D", fontSize: 13, marginTop: 4 },
  cardFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 16 },
  badge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 },
  badgeCastle: { backgroundColor: "#EEF2E8" },
  badgeNature: { backgroundColor: "#E6F2EA" },
  badgeHistory: { backgroundColor: "#F0ECE4" },
  badgeText: { fontSize: 11, fontWeight: "700", color: "#4A5C4E" },
  cardMore: { color: "#2E6B45", fontWeight: "700", fontSize: 13 },
  screenTitle: { fontSize: 30, fontWeight: "900", color: "#182E22", paddingHorizontal: 20, marginTop: 8 },
  screenSubtitle: { fontSize: 14, color: "#66756A", paddingHorizontal: 20, marginTop: 6, marginBottom: 16 },
  search: {
    marginHorizontal: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: "#1B2E22",
    borderWidth: 1,
    borderColor: "#E0E6DC",
    marginBottom: 8,
  },
  emptyBox: {
    marginHorizontal: 16,
    marginTop: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E4E9E0",
  },
  emptyEmoji: { fontSize: 34, marginBottom: 12 },
  emptyTitle: { fontSize: 18, fontWeight: "800", color: "#1B2E22" },
  emptyText: { fontSize: 14, color: "#6B786E", textAlign: "center", marginTop: 8, lineHeight: 20 },
  routeCard: {
    marginHorizontal: 16,
    marginTop: 4,
    borderRadius: 26,
    backgroundColor: "#184F35",
    padding: 22,
  },
  routeTag: { color: "#B8D9C1", fontSize: 10, fontWeight: "800", letterSpacing: 1.5 },
  routeTitle: { color: "#FFFFFF", fontSize: 28, fontWeight: "900", marginTop: 10 },
  routeDesc: { color: "#DDEDE0", fontSize: 16, marginTop: 8 },
  routeMetaRow: { flexDirection: "row", gap: 10, marginTop: 18 },
  routeMetaPill: { backgroundColor: "rgba(255,255,255,0.14)", paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999 },
  routeMetaText: { color: "#FFFFFF", fontWeight: "600", fontSize: 13 },
  profileCard: {
    marginHorizontal: 16,
    marginTop: 8,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 22,
    borderWidth: 1,
    borderColor: "#E4E9E0",
  },
  profileName: { fontSize: 22, fontWeight: "900", color: "#182E22" },
  profileMeta: { fontSize: 14, color: "#5F6E62", marginTop: 10 },
  profileHint: { fontSize: 14, color: "#6B786E", marginTop: 16, lineHeight: 21 },
  nav: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 6,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E8ECE4",
  },
  navItem: { alignItems: "center", minWidth: 58, paddingVertical: 4 },
  navText: { fontSize: 10, color: "#7B877E", fontWeight: "600" },
  navTextActive: { color: "#184F35", fontWeight: "800" },
  navDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: "#184F35", marginTop: 4 },
  detailHero: {
    backgroundColor: "#184F35",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 28,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  backBtn: { alignSelf: "flex-start", paddingVertical: 8, paddingRight: 12 },
  backBtnText: { color: "#D8EBDD", fontSize: 16, fontWeight: "700" },
  detailEmoji: { fontSize: 54, marginTop: 8 },
  detailKicker: { color: "#B8D9C1", fontSize: 11, fontWeight: "800", letterSpacing: 2, marginTop: 14 },
  detailTitle: { color: "#FFFFFF", fontSize: 34, lineHeight: 40, fontWeight: "900", marginTop: 8 },
  detailRegion: { color: "#D4E8D8", fontSize: 15, marginTop: 6 },
  detailBody: { padding: 20 },
  detailMetaRow: { flexDirection: "row", marginBottom: 18 },
  detailInfo: { fontSize: 16, lineHeight: 26, color: "#3D4D41" },
  tipBox: {
    marginTop: 22,
    backgroundColor: "#EEF4EA",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#D8E4D2",
  },
  tipTitle: { fontSize: 13, fontWeight: "800", color: "#2E5C40", marginBottom: 6 },
  tipText: { fontSize: 14, lineHeight: 21, color: "#4E6153" },
  primaryBtn: {
    marginTop: 24,
    backgroundColor: "#184F35",
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
  },
  primaryBtnActive: { backgroundColor: "#FDECEC", borderWidth: 1, borderColor: "#F2C7C3" },
  primaryBtnText: { color: "#FFFFFF", fontWeight: "800", fontSize: 15 },
  primaryBtnTextActive: { color: "#B94A40" },
});
