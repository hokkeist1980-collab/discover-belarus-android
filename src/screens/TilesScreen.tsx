import React from "react";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { TileCard } from "../components/TileCard";
import { TileItem } from "../data/tiles";
import { commonStyles } from "../theme/theme";

type Props = {
  title: string;
  subtitle: string;
  tiles: TileItem[];
};

export function TilesScreen({ title, subtitle, tiles }: Props) {
  const onTilePress = (item: TileItem) => {
    Alert.alert(item.title, `${item.subtitle}\n\nДействие для плитки будет подключено позже.`);
  };

  return (
    <ScrollView style={commonStyles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={commonStyles.title}>{title}</Text>
      <Text style={commonStyles.subtitle}>{subtitle}</Text>
      <View style={styles.grid}>
        {tiles.map((item) => (
          <TileCard key={item.id} item={item} onPress={onTilePress} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 40 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", gap: 12 },
});
