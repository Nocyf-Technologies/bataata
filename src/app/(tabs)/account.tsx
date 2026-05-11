import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Colors } from "@/theme";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

export default function AccountScreen() {
  const router = useRouter();

  const RouteSection = ({ title, routes, group }: { title: string; routes: { name: string; path: string }[]; group: string }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.routeList}>
        {routes.map((route, index) => (
          <TouchableOpacity
            key={index}
            style={styles.routeItem}
            onPress={() => router.push(route.path as any)}
          >
            <View style={styles.routeInfo}>
              <Text style={styles.routeName}>{route.name}</Text>
              <Text style={styles.routePath}>{route.path}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={Colors.gray[300]} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Development Routes</Text>
        <Text style={styles.headerSubtitle}>Easy tracking of all screens</Text>
      </View>
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <RouteSection
          title="Protected Routes (Tabs)"
          group="(tabs)"
          routes={[
            { name: "Dashboard / Home", path: "/(tabs)" },
            { name: "Goals", path: "/(tabs)/goals" },
            { name: "Groups", path: "/(tabs)/groups" },
            { name: "Meeting", path: "/(tabs)/meeting" },
            { name: "Account (Current)", path: "/(tabs)/account" },
          ]}
        />

        <RouteSection
          title="Authentication"
          group="(auth)"
          routes={[
            { name: "Login", path: "/(auth)/login" },
            { name: "Sign Up", path: "/(auth)/signup" },
            { name: "Forgot Password", path: "/(auth)/forgot-password" },
            { name: "Reset Password", path: "/(auth)/reset-password" },
            { name: "Verify Email", path: "/(auth)/verify-email" },
            { name: "Welcome Back", path: "/(auth)/welcome-back" },
            { name: "Re-authentication", path: "/(auth)/reauth" },
          ]}
        />

        <RouteSection
          title="Onboarding"
          group="(onboarding)"
          routes={[
            { name: "Step 1: Welcome", path: "/(onboarding)/step-1" },
            { name: "Step 2: Collaborate", path: "/(onboarding)/step-2" },
            { name: "Step 3: Track", path: "/(onboarding)/step-3" },
            { name: "Step 4: Get Started", path: "/(onboarding)/step-4" },
          ]}
        />
        
        <View style={styles.footer}>
          <Text style={styles.footerText}>Bataata Development Build v1.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FBFBFB",
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F1F3",
    backgroundColor: "#FFF",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.gray[900],
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.gray[500],
    marginTop: 4,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.primary,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 12,
  },
  routeList: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#F0F1F3",
  },
  routeItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F1F3",
  },
  routeInfo: {
    flex: 1,
  },
  routeName: {
    fontSize: 16,
    fontWeight: "500",
    color: Colors.gray[900],
  },
  routePath: {
    fontSize: 12,
    color: Colors.gray[500],
    marginTop: 2,
  },
  footer: {
    marginTop: 20,
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    color: Colors.gray[300],
  },
});
