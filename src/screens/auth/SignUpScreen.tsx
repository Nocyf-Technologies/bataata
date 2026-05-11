import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { Colors } from "@/theme";
import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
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
import CountryPicker, {
  Country,
  CountryCode,
} from "react-native-country-picker-modal";
import { SafeAreaView } from "react-native-safe-area-context";
import * as z from "zod";

const signUpSchema = z
  .object({
    fullName: z.string().min(2, "Full name is required"),
    email: z.string().email("Invalid email address"),
    phoneNumber: z.string().min(10, "Phone number must be at least 10 digits"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Please confirm your password"),
    terms: z.literal(true, {
      errorMap: () => ({ message: "You must accept the terms" }),
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type SignUpFormValues = z.infer<typeof signUpSchema>;

export const SignUpScreen = () => {
  const router = useRouter();
  const [countryCode, setCountryCode] = React.useState<CountryCode>("US");
  const [callingCode, setCallingCode] = React.useState("1");
  const [showCountryPicker, setShowCountryPicker] = React.useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      phoneNumber: "",
      password: "",
      confirmPassword: "",
      terms: false as any,
    },
  });

  const onSubmit = (data: SignUpFormValues) => {
    console.log("Sign Up data:", { ...data, callingCode });
    // Handle signup logic
    router.push("/(auth)/verify-email");
  };

  const onSelectCountry = (country: Country) => {
    setCountryCode(country.cca2);
    setCallingCode(country.callingCode[0]);
    setShowCountryPicker(false);
  };

  const PhonePrefix = () => (
    <TouchableOpacity
      style={styles.phonePrefix}
      onPress={() => setShowCountryPicker(true)}
      activeOpacity={0.7}
    >
      <CountryPicker
        countryCode={countryCode}
        withFilter
        withFlag
        withCallingCode
        withEmoji
        onSelect={onSelectCountry}
        visible={showCountryPicker}
        onClose={() => setShowCountryPicker(false)}
        containerButtonStyle={styles.countryPickerButton}
      />
      <Text style={styles.prefixText}>+{callingCode}</Text>
      <View style={styles.prefixDivider} />
    </TouchableOpacity>
  );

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
          {/* Header */}
          <View style={styles.header}>
            {router.canGoBack() && (
              <TouchableOpacity
                onPress={() => router.back()}
                style={styles.backButton}
              >
                <Ionicons
                  name="arrow-back"
                  size={24}
                  color={Colors.gray[900]}
                />
              </TouchableOpacity>
            )}
            <Text style={styles.headerTitle}>Create Account</Text>
            <View style={styles.placeholder} />
          </View>

          {/* Title Section */}
          <View style={styles.titleSection}>
            <Text style={styles.title}>Create your account</Text>
            <Text style={styles.subtitle}>Please provide your details</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <Controller
              control={control}
              name="fullName"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  placeholder="Full Name"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.fullName?.message}
                />
              )}
            />
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  placeholder="Email Address"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.email?.message}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              )}
            />
            <Controller
              control={control}
              name="phoneNumber"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  placeholder="Phone Number"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.phoneNumber?.message}
                  keyboardType="phone-pad"
                  leftIcon={<PhonePrefix />}
                />
              )}
            />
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
            <Controller
              control={control}
              name="confirmPassword"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  placeholder="Confirm Password"
                  isPassword
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.confirmPassword?.message}
                />
              )}
            />

            {/* Terms & Conditions */}
            <View style={styles.termsContainer}>
              <Controller
                control={control}
                name="terms"
                render={({ field: { onChange, value } }) => (
                  <Checkbox checked={value} onPress={() => onChange(!value)} />
                )}
              />
              <Text style={styles.termsText}>
                By creating an account with{" "}
                <Text style={styles.brandText}>Bataata</Text>, you agree to our{" "}
                <Text style={styles.linkText}>
                  Terms & Conditions and Privacy Policy
                </Text>
                .
              </Text>
            </View>
            {errors.terms && (
              <Text style={styles.errorText}>{errors.terms.message}</Text>
            )}
          </View>

          {/* Action Button */}
          <Button
            title="Continue"
            onPress={handleSubmit(onSubmit)}
            disabled={!isValid}
            style={styles.continueButton}
          />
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
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 40,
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
  titleSection: {
    marginTop: 20,
    marginBottom: 18,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.gray[900],
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.gray[600],
  },
  form: {
    marginBottom: 30,
  },
  phonePrefix: {
    flexDirection: "row",
    alignItems: "center",
  },
  countryPickerButton: {
    marginRight: 4,
    justifyContent: "center",
  },
  prefixText: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.gray[900],
    marginRight: 8,
  },
  prefixDivider: {
    width: 1,
    height: 20,
    backgroundColor: Colors.gray[100],
  },
  termsContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 10,
    gap: 10,
  },
  termsText: {
    flex: 1,
    fontSize: 14,
    color: Colors.gray[600],
    lineHeight: 20,
  },
  brandText: {
    fontWeight: "700",
    color: Colors.gray[900],
  },
  linkText: {
    fontWeight: "700",
    color: Colors.primary,
  },
  errorText: {
    color: Colors.red,
    fontSize: 12,
    marginTop: 4,
  },
  continueButton: {
    marginTop: 10,
  },
});
