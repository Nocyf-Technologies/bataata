import { Colors, Spacing } from "@/theme";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface SocialButtonProps {
  provider: "google" | "apple";
  onPress: () => void;
}

export const SocialButton: React.FC<SocialButtonProps> = ({
  provider,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        {provider === "google" ? (
          <Image
            source={require("../../../assets/google-logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        ) : (
          <Image
            source={require("../../../assets/apple-logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        )}
        <Text style={styles.text}>
          Continue with {provider === "google" ? "Google" : "Apple"}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.gray[50],
    borderRadius: 12,
    padding: 12,
    width: "100%",
    marginBottom: Spacing.medium,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.medium,
  },
  text: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.gray[900],
  },
  logo: {
    width: 20,
    height: 20,
  },
});
