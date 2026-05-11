import { Button } from "@/components/ui/Button";
import { OtpInput } from "@/components/ui/OtpInput";
import { Colors } from "@/theme";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export const EmailVerificationScreen = () => {
  const router = useRouter();
  const { type, email: paramEmail } = useLocalSearchParams<{
    type?: string;
    email?: string;
  }>();
  const [code, setCode] = useState(["", "", "", ""]);
  const email = paramEmail || "johndoe@gmail.com";

  const isComplete = code.every((digit) => digit !== "");

  const handleContinue = () => {
    if (isComplete) {
      console.log("Verifying code:", code.join(""));
      if (type === "forgot_password") {
        router.push("/(auth)/reset-password");
      } else {
        router.replace("/(tabs)");
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          {router.canGoBack() && (
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.backButton}
            >
              <Ionicons name="arrow-back" size={24} color={Colors.gray[900]} />
            </TouchableOpacity>
          )}
          <Text style={styles.headerTitle}>
            {type === "forgot_password" ? "Forgot Password" : "Verify Email"}
          </Text>
          <View style={styles.placeholder} />
        </View>

        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.description}>
            We sent a verification code to your email address,{" "}
            <Text style={styles.emailText}>{email}</Text>
          </Text>

          <View style={styles.otpSection}>
            <OtpInput code={code} setCode={setCode} />
          </View>

          <TouchableOpacity style={styles.resendContainer}>
            <Text style={styles.resendText}>
              Haven’t seen code yet?{" "}
              <Text style={styles.resendLink}>Send code again</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Footer Button */}
      <View style={styles.footer}>
        <Button
          title="Continue"
          onPress={handleContinue}
          disabled={!isComplete}
          style={styles.continueButton}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[50],
    marginBottom: 20,
  },
  backButton: {
    width: 24,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.gray[900],
  },
  placeholder: {
    width: 24,
  },
  content: {
    alignItems: "center",
    marginTop: 20,
  },
  description: {
    fontSize: 14,
    color: Colors.gray[600],
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  emailText: {
    fontWeight: "500",
    color: Colors.gray[900],
  },
  otpSection: {
    marginBottom: 30,
  },
  resendContainer: {
    marginTop: 10,
  },
  resendText: {
    fontSize: 14,
    color: Colors.gray[600],
  },
  resendLink: {
    fontWeight: "700",
    color: Colors.primary,
  },
  footer: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  continueButton: {
    width: "100%",
  },
});
