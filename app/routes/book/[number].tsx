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

interface Book {
  number: number;
  title: string;
  originalTitle: string;
  releaseDate: string;
  description: string;
  pages: number;
  cover: string;
  index: number;
}

export default function BookDetailScreen() {
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const { number } = useLocalSearchParams();

  useEffect(() => {
    fetch("https://potterapi-fedeperin.vercel.app/en/books")
      .then((res) => res.json())
      .then((data: Book[]) => {
        const foundBook = data.find((b) => b.number.toString() === number);
        setBook(foundBook || null);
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

  if (!book) {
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
        <Image source={{ uri: book.cover }} style={styles.coverImage} />
      </View>

      {/* 2. Main Titles */}
      <Text style={styles.titleText}>{book.title}</Text>
      <Text style={styles.originalTitleText}>
        Original Title: "{book.originalTitle}"
      </Text>

      {/* 3. Book Metadata Grid Badge */}
      <View style={styles.metaContainer}>
        <View style={styles.metaBadge}>
          <Text style={styles.metaLabel}>PAGES</Text>
          <Text style={styles.metaValue}>{book.pages}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.metaBadge}>
          <Text style={styles.metaLabel}>RELEASED</Text>
          <Text style={styles.metaValue}>
            {book.releaseDate.split("/").pop()}
          </Text>
          {/* Just the year */}
        </View>
        <View style={styles.divider} />
        <View style={styles.metaBadge}>
          <Text style={styles.metaLabel}>BOOK NO.</Text>
          <Text style={styles.metaValue}>#{book.number}</Text>
        </View>
      </View>

      {/* 4. Book Summary / Description */}
      <View style={styles.summarySection}>
        <Text style={styles.sectionHeading}>Summary</Text>
        <Text style={styles.descriptionText}>{book.description}</Text>
      </View>
    </ScrollView>
  );
}

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: "#0B0C10", // Mystical Midnight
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
    // Creates a glowing/soft dark shadow behind the floating cover image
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
    height: width * 1.1 * 1.4, // Maintains realistic book proportions
    borderRadius: 12,
  },
  titleText: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#D4AF37", // Hogwarts Gold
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
    flexDirection: "row",
    backgroundColor: "#1F2833", // Aged Parchment Dark Card
    borderRadius: 16,
    paddingVertical: 16,
    width: "100%",
    justifyContent: "space-around",
    alignItems: "center",
    marginBottom: 32,
  },
  metaBadge: {
    alignItems: "center",
    flex: 1,
  },
  metaLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: "#8E94A0",
    letterSpacing: 1,
    marginBottom: 4,
  },
  metaValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#C5C6C7", // Soft Silver
  },
  divider: {
    width: 1,
    height: 30,
    backgroundColor: "#455161",
  },
  summarySection: {
    width: "100%",
    alignSelf: "flex-start",
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#D4AF37",
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  descriptionText: {
    fontSize: 16,
    color: "#C5C6C7",
    lineHeight: 26, // Adds breathing room between text sentences
    textAlign: "justify",
  },
  errorText: {
    color: "#D4AF37",
    fontSize: 18,
  },
});
