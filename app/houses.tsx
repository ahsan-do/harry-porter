import { Href, Link } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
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

export default function House() {
  const [details, setDetails] = useState<houses[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchHouses = async () => {
    try {
      const response = await fetch(
        "https://potterapi-fedeperin.vercel.app/en/houses",
      );
      const data = await response.json();
      console.log(data);

      setDetails(data);
    } catch (err) {
      console.log("error", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHouses();
  }, []);

  type ItemProps = {
    house: string;
    emoji: string;
  };

  if (loading) {
    return (
      <View style={[styles.screenContainer, styles.centered]}>
        <ActivityIndicator size="large" color="#D4AF37" />
      </View>
    );
  }

  const ItemCard = ({ house, emoji }: ItemProps) => (
    <View style={styles.card}>
      <View style={styles.emojiContainer}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>
      <View style={styles.cardDetails}>
        <Text style={styles.titleText}>{house}</Text>
      </View>
    </View>
  );

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={"#0B0C10"} />
      <View style={styles.screenContainer}>
        <FlatList
          data={details}
          style={styles.listOuter}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.columnWrapper}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          renderItem={({ item }) => (
            <Link href={`/routes/house/${item.index}` as Href} asChild>
              <TouchableOpacity>
                <ItemCard house={item.house} emoji={item.emoji} />
              </TouchableOpacity>
            </Link>
          )}
          keyExtractor={(item) => item.index.toString()}
          numColumns={2}
        />
      </View>
    </>
  );
}

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2;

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
  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 12, // Acts as the vertical separator between rows
  },
  card: {
    backgroundColor: "c",
    borderRadius: 12,
    padding: 12,
    width: CARD_WIDTH, // Explicit width ensures items don't stretch weirdly
    alignItems: "center", // Center elements vertically in the column
    // Shadow styling
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  emojiContainer: {
    width: "100%", // Fill the width of the card
    height: CARD_WIDTH * 1.4, // Keep a standard book aspect ratio
    borderRadius: 8,
    backgroundColor: "#1F2833",
    marginBottom: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  emoji: {
    fontSize: 100,
  },
  cardDetails: {
    flex: 1,
    // marginLeft: 16,
    justifyContent: "center",
  },
  titleText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#D4AF37",
    textAlign: "center",
    marginBottom: 2,
    height: 38,
  },
  dateText: {
    fontSize: 14,
    color: "#8e8e93",
  },
});
