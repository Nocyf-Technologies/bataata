import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Colors } from "@/theme";

export default function GroupsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Groups Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.white,
  },
  text: {
    fontSize: 20,
    color: Colors.gray[900],
  },
});
