import React from "react";
import { SafeAreaView, StatusBar, StyleSheet, Text, View } from "react-native";
import PagerView from "react-native-pager-view";
import { screen2Tiles, screen3Tiles, screen4Tiles } from "./src/data/tiles";
import { MainScreen } from "./src/screens/MainScreen";
import { TilesScreen } from "./src/screens/TilesScreen";
import { theme } from "./src/theme/theme";

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <PagerView style={styles.pager} initialPage={0}>
        <View key="1" style={styles.page}>
          <MainScreen />
        </View>
        <View key="2" style={styles.page}>
          <TilesScreen title="Экран 2" subtitle="Кликабельные плитки. Контент будет добавлен позже." tiles={screen2Tiles} />
        </View>
        <View key="3" style={styles.page}>
          <TilesScreen title="Экран 3" subtitle="Кликабельные плитки. Контент будет добавлен позже." tiles={screen3Tiles} />
        </View>
        <View key="4" style={styles.page}>
          <TilesScreen title="Экран 4" subtitle="Кликабельные плитки. Контент будет добавлен позже." tiles={screen4Tiles} />
        </View>
      </PagerView>
      <View style={styles.hint}>
        <Text style={styles.hintText}>Свайпайте влево/вправо для переключения экранов</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  pager: { flex: 1 },
  page: { flex: 1 },
  hint: {
    paddingVertical: 10,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  hintText: { fontSize: 12, color: theme.colors.mutedText },
});
