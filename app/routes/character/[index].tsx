import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

interface Characters {
  fullName: string;
  nickname: string;
  hogwartsHouse: string;
  interpretedBy: string;
  children: [];
  image: string;
  birthdate: string;
  index: number;
}

export default function CharacterDetailScreen() {
  const [character, setCharacter] = useState<Characters | null>(null);
  const [loading, setLoading] = useState(true);
  const { index } = useLocalSearchParams();

  useEffect(() => {
    fetch("https://potterapi-fedeperin.vercel.app/en/characters")
      .then((res) => res.json())
      .then((data: Characters[]) => {
        const foundCharacter = data.find((c) => c.index.toString() === index);
        setCharacter(foundCharacter || null);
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

  if (!character) {
    return (
      <View style={[styles.screenContainer, styles.centered]}>
        <Text style={styles.errorText}>Mischief Managed! Book not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.screenContainer}
      contentContainerStyle={styles.scrollContent}
    >
      {/* 1. Large Book Cover with dynamic sizing */}
      <View style={styles.imageShadowContainer}>
        <Image source={{ uri: character.image }} style={styles.coverImage} />
      </View>

      {/* 2. Main Titles */}
      <Text style={styles.titleText}>{character.fullName}</Text>
      <Text style={styles.originalTitleText}>AKA "{character.nickname}"</Text>

      {/* 3. Book Metadata Grid Badge */}
      <View style={styles.metaContainer}>
        <View style={styles.metaBadge}>
          <Text style={styles.metaLabel}>Birth Place</Text>
          <Text style={styles.metaValue}>{character.birthdate}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.metaBadge}>
          <Text style={styles.metaLabel}>House</Text>
          <Text style={styles.metaValue}>{character.hogwartsHouse}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.metaBadge}>
          <Text style={styles.metaLabel}>Interpreted By</Text>
          <Text style={styles.metaValue}>
            {character.interpretedBy.length === 0
              ? "N/A"
              : character.interpretedBy}
          </Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.metaBadge}>
          <Text style={styles.metaLabel}>Children</Text>
          <Text style={styles.metaValue}>
            {character.children.length === 0
              ? "N/A"
              : character.children.join(", ")}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const { width } = Dimensions.get("window");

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
  imageShadowContainer: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 10,
    marginBottom: 24,
  },
  coverImage: {
    marginTop: 15,
    width: width * 0.95,
    height: width * 1.1 * 1.4, 
    borderRadius: 12,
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
