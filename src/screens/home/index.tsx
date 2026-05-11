import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export function Home() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Bataata Mobile App</Text>
      <TouchableOpacity onPress={() => router.push("/(onboarding)/step-1")}>
        <Text>Get Started</Text>
      </TouchableOpacity>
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
