import { StyleSheet, Text, View } from "react-native";

export function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Bataata Mobile App</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
  },
});
