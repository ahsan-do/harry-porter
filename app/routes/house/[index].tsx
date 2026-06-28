import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

interface houses {
  house: string;
  emoji: string;
  founder: string;
  colors: [];
  animal: string;
  index: number;
}

export default function HouseDetailScreen() {
  const [house, setHouse] = useState<houses | null>(null);
  const [loading, setLoading] = useState(true);
  const { index } = useLocalSearchParams();

  useEffect(() => {
    fetch("https://potterapi-fedeperin.vercel.app/en/houses")
      .then((res) => res.json())
      .then((data: houses[]) => {
        const foundHouse = data.find((c) => c.index.toString() === index);
        setHouse(foundHouse || null);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  });

  if (loading) {
    return (
      <View style={[styles.screenContainer, styles.centered]}>
        <ActivityIndicator size="large" color="#D4AF37" />
      </View>
    );
  }

  if (!house) {
    return (
      <View style={[styles.screenContainer, styles.centered]}>
        <Text style={styles.errorText}>Mischief Managed! House not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.screenContainer}
      contentContainerStyle={styles.scrollContent}
    >
      {/* 1. Large Book Cover with dynamic sizing */}
      <View style={styles.emojiShadowContainer}>
        <Text style={styles.emoji}>{house.emoji}</Text>
      </View>

      {/* 2. Main Titles */}
      <Text style={styles.titleText}>{house.house}</Text>
      <Text style={styles.originalTitleText}>Founder "{house.founder}"</Text>

      {/* 3. Book Metadata Grid Badge */}
      <View style={styles.metaContainer}>
        <View style={styles.metaBadge}>
          <Text style={styles.metaLabel}>Colors</Text>
          <Text style={styles.metaValue}>{house.colors.join(", ")}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.metaBadge}>
          <Text style={styles.metaLabel}>Animal</Text>
          <Text style={styles.metaValue}>{house.animal}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2;

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: "#0B0C10",
  },
  scrollContent: {
    padding: 24,
    alignItems: "center",
  },
  centered: {
    justifyContent: "center",
    alignItems: "center",
  },
  emojiShadowContainer: {
    backgroundColor: "#0B0C10",
    alignItems: "center",
  },
  emoji: {
    marginTop: 15,
    borderRadius: 12,
    fontSize: 200,
  },
  titleText: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#D4AF37",
    textAlign: "center",
    marginBottom: 6,
  },
  originalTitleText: {
    fontSize: 14,
    fontStyle: "italic",
    color: "#8E94A0",
    textAlign: "center",
    marginBottom: 24,
  },
  metaContainer: {
    flexDirection: "column",
    backgroundColor: "#1F2833",
    borderRadius: 16,
    paddingVertical: 16,
    paddingLeft: 16,
    width: "100%",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    marginBottom: 32,
  },
  metaBadge: {
    alignItems: "flex-start",
    flex: 1,
  },
  metaLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: "#8E94A0",
    letterSpacing: 1,
    marginVertical: 4,
  },
  metaValue: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: "bold",
    color: "#C5C6C7",
    textAlign: "left",
  },
  divider: {
    width: "90%",
    marginHorizontal: 10,
    height: 1,
    backgroundColor: "#455161",
  },

  errorText: {
    color: "#D4AF37",
    fontSize: 18,
  },
});
