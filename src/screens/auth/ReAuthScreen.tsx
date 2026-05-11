import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Colors } from "@/theme";
import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as z from "zod";

const reAuthSchema = z.object({
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type ReAuthFormValues = z.infer<typeof reAuthSchema>;

export const ReAuthScreen = () => {
  const router = useRouter();
  const userName = "John";
  const userFullName = "John Doe";
  // Mock profile image
  const profileImage =
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80";

  const [isFaceIdActivated, setIsFaceIdActivated] = React.useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<ReAuthFormValues>({
    resolver: zodResolver(reAuthSchema),
    mode: "onChange",
    defaultValues: {
      password: "",
    },
  });

  const onSubmit = (data: ReAuthFormValues) => {
    console.log("Re-auth success:", data);
    router.replace("/(tabs)");
  };

  const handleFaceIdAuth = async () => {
    // In a real app, we would use expo-local-authentication
    // For now, we simulate the prompt and state change
    if (!isFaceIdActivated) {
      // Simulation of activation
      setIsFaceIdActivated(true);
      console.log("Face ID activated");
    } else {
      // Simulation of login
      console.log("Face ID login success");
      router.replace("/(tabs)");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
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
                Please enter your password to log into your account
              </Text>
            </View>
            <Image
              source={{ uri: profileImage }}
              style={styles.profileImage}
              contentFit="cover"
              transition={1000}
            />
          </View>

          {/* Form */}
          <View style={styles.form}>
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  placeholder="Password"
                  isPassword
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.password?.message}
                />
              )}
            />
            <TouchableOpacity
              style={styles.forgotPassword}
              onPress={() => router.push("/(auth)/forgot-password")}
            >
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          {/* Action Button */}
          <Button
            title="Log In"
            onPress={handleSubmit(onSubmit)}
            disabled={!isValid}
            style={styles.loginButton}
          />

          {/* Face ID Option (iOS Only) */}
          {Platform.OS === "ios" && (
            <TouchableOpacity
              style={styles.faceIdOption}
              onPress={handleFaceIdAuth}
            >
              <Ionicons name="scan-outline" size={24} color={Colors.primary} />
              <Text style={styles.faceIdText}>
                {isFaceIdActivated
                  ? "Tap to login with Face ID"
                  : "Activate Face ID"}
              </Text>
            </TouchableOpacity>
          )}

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
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    alignItems: "center",
    paddingTop: 20,
    marginBottom: 24,
  },
  logo: {
    width: 150,
    height: 50,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    display: "flex",
    flexDirection: "column",
    minHeight: "99%",
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  logoSection: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 40,
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  logoCircle: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#F1611A",
    justifyContent: "center",
    alignItems: "center",
  },
  logoDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.white,
  },
  logoText: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.gray[900],
  },
  userHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  userTextContainer: {
    flex: 1,
    marginRight: 16,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.gray[900],
    marginBottom: 4,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: Colors.gray[600],
    lineHeight: 20,
  },
  profileImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: Colors.gray[50],
  },
  form: {
    marginBottom: 20,
  },
  forgotPassword: {
    alignSelf: "flex-start",
    marginTop: -8,
  },
  forgotPasswordText: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.primary,
  },
  loginButton: {
    marginTop: 10,
    marginBottom: 30,
  },
  faceIdOption: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginBottom: 40,
  },
  faceIdText: {
    fontSize: 15,
    color: Colors.gray[600],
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
