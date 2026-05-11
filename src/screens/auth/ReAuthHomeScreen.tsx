import { Button } from "@/components/ui/Button";
import { Colors } from "@/theme";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export const ReAuthHomeScreen = () => {
  const router = useRouter();
  const userName = "John";
  const userFullName = "John Doe";
  const profileImage =
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80";

  const handleFaceIdAuth = () => {
    console.log("Triggering Face ID Auth...");
    // Simulate Face ID prompt
    // If successful, router.replace("/");
    router.replace("/(tabs)");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Logo header */}
        <View style={styles.header}>
          <Image
            source={require("../../../assets/app-logo.png")}
            style={styles.logo}
            contentFit="contain"
          />
        </View>

        {/* User Info Header */}
        <View style={styles.userHeader}>
          <View style={styles.userTextContainer}>
            <Text style={styles.welcomeTitle}>Welcome Back, {userName}</Text>
            <Text style={styles.welcomeSubtitle}>
              Your session has expired. Please authenticate to continue.
            </Text>
          </View>
          <Image
            source={{ uri: profileImage }}
            style={styles.profileImage}
            contentFit="cover"
            transition={1000}
          />
        </View>

        <View style={styles.faceIdContainer}>
          <Image
            source={require("../../../assets/face-id-illustration.png")}
            style={styles.faceIdIllustration}
            contentFit="contain"
          />
        </View>

        {/* Main Actions */}
        <View style={styles.actions}>
          {Platform.OS === "ios" && (
            <Button
              title="Sign in with Face ID"
              onPress={handleFaceIdAuth}
              leftIcon={
                <Ionicons name="scan-outline" size={20} color={Colors.white} />
              }
              style={styles.primaryButton}
            />
          )}

          <TouchableOpacity
            style={styles.passwordLink}
            onPress={() => router.push("/(auth)/reauth")}
          >
            <Text style={styles.passwordLinkText}>Sign in with Password</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Not {userFullName}?{" "}
            <Text
              style={styles.switchAccountText}
              onPress={() => router.push("/(auth)/login")}
            >
              Log In
            </Text>
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 40,
    flexGrow: 1,
  },
  header: {
    alignItems: "center",
    paddingTop: 20,
    marginBottom: 40,
  },
  logo: {
    width: 150,
    height: 50,
  },
  faceIdContainer: {
    backgroundColor: "rgba(241, 97, 26, 0.1)",
    marginHorizontal: "auto",
    marginTop: 20,
    marginBottom: 40,
    alignSelf: "flex-start",
    padding: 28,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 32,
  },
  faceIdIllustration: {
    width: 88,
    height: 88,
  },
  userHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 60,
  },
  userTextContainer: {
    flex: 1,
    marginRight: 16,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.gray[900],
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: Colors.gray[600],
    lineHeight: 24,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: Colors.gray[50],
  },
  actions: {
    gap: 16,
    marginBottom: 40,
  },
  primaryButton: {
    backgroundColor: Colors.gray[900],
  },
  passwordLink: {
    alignItems: "center",
    padding: 12,
  },
  passwordLinkText: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.primary,
  },
  footer: {
    marginTop: "auto",
    alignItems: "center",
  },
  footerText: {
    fontSize: 15,
    color: Colors.gray[600],
  },
  switchAccountText: {
    fontWeight: "700",
    color: Colors.primary,
  },
});
