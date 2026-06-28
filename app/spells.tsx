import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View,
} from "react-native";

interface Spells {
  spell: string;
  use: string;
  index: number;
}

const spells = () => {
  const [loading, setLoading] = useState(true);
  const [spells, setSpells] = useState<Spells[]>([]);

  useEffect(() => {
    fetchSpells();
  }, []);

  const fetchSpells = async () => {
    try {
      const response = await fetch(
        "https://potterapi-fedeperin.vercel.app/en/spells",
      );
      const data = await response.json();
      setSpells(data);
      console.log(data);
    } catch (err) {
      console.log("error", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    <View style={[styles.screenContainer, styles.centered]}>
      <ActivityIndicator size={"large"} color={"#D4AF37"} />
    </View>;
  }

  type ItemProps = {
    spell: string;
    use: string;
  };
  const ItemSpell = ({ spell, use }: ItemProps) => (
    <View style={styles.card}>
      <View>
        <Text style={styles.spell}>{spell}</Text>
        <Text style={styles.description}>{use}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.screenContainer}>
      <FlatList
        data={spells}
        style={styles.listOuter}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <ItemSpell spell={item.spell} use={item.use} />
        )}
        keyExtractor={(item) => item.index.toString()}
      />
    </View>
  );
};

export default spells;

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: "#0B0C10",
  },
  centered: {
    justifyContent: "center",
    alignItems: "center",
  },
  listOuter: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 40,
  },
  separator: {
    height: 12,
  },

  card: {
    backgroundColor: "#1F2833",
    borderRadius: 12,
    padding: 12,
    width: "100%", // Explicit width ensures items don't stretch weirdly
    alignItems: "flex-start", // Center elements vertically in the column
    // Shadow styling
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  spell: {
    color: "#D4AF37",
    fontWeight: "600",
    fontSize: 22,
  },
  description: {
    color: "#8E94A0",
    fontSize: 14,
  },
});
