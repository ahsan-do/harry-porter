import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const Index = () => {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.push("/book")}>
        <Text style={styles.text}>Books</Text>
      </Pressable>
      <View style={styles.divider} />
      <Pressable onPress={() => router.push("/characters")}>
        <Text style={styles.text}>Characters</Text>
      </Pressable>
      <View style={styles.divider} />
      <Pressable onPress={() => router.push("/houses")}>
        <Text style={styles.text}>Houses</Text>
      </Pressable>
      <View style={styles.divider} />
      <Pressable onPress={() => router.push("/spells")}>
        <Text style={styles.text}>Spells</Text>
      </Pressable>
    </View>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0C10",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 34,
    fontWeight: "600",
    color: "#D4AF37",
    textAlign: "center",
    marginBottom: 2,
  },
  divider: {
    height: 2,
    width: "60%",
    backgroundColor: "#455161",
    marginVertical: 10,
  },
});
