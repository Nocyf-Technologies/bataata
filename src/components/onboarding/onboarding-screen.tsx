import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const COLORS = {
  dark: "#282828",
  orange: "#F1611A",
  white: "#FFFFFF",
  gray: "#5D6679",
};

interface OnboardingScreenProps {
  imageSource: any;
  title: string;
  description: string;
  nextRoute: string;
  isLastStep?: boolean;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  imageSource,
  title,
  description,
  nextRoute,
  isLastStep = false,
}) => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Logo header */}
      <View style={styles.header}>
        <Image
          source={require("../../../assets/app-logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <View style={styles.content}>
        <View style={styles.illustrationContainer}>
          <Image
            source={imageSource}
            style={styles.illustration}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      {/* Cta Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            if (isLastStep) {
              router.replace(nextRoute as any);
            } else {
              router.push(nextRoute as any);
            }
          }}
        >
          <Text style={styles.buttonText}>
            {isLastStep ? "Get Started" : "Continue"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.skipButton}
          onPress={() => router.replace("/(tabs)")}
        >
          <Text style={styles.skipText}>Skip to home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    alignItems: "center",
    paddingTop: 20,
  },
  logo: {
    width: 150,
    height: 50,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  illustrationContainer: {
    marginBottom: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  illustration: {
    width: 300,
    height: 300,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "left",
    marginBottom: 16,
    color: COLORS.dark,
    width: "100%",
  },
  description: {
    fontSize: 15,
    textAlign: "left",
    color: COLORS.gray,
    lineHeight: 24,
    width: "100%",
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    alignItems: "center",
  },
  button: {
    backgroundColor: COLORS.dark,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    width: "100%",
    shadowColor: COLORS.dark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "700",
  },
  skipButton: {
    marginTop: 20,
    padding: 10,
  },
  skipText: {
    color: COLORS.orange,
    fontSize: 16,
    fontWeight: "600",
  },
});
