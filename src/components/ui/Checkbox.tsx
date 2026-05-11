import React from "react";
import { TouchableOpacity, StyleSheet, View } from "react-native";
import { Colors } from "@/theme";
import { Ionicons } from "@expo/vector-icons";

interface CheckboxProps {
  checked: boolean;
  onPress: () => void;
}

export const Checkbox: React.FC<CheckboxProps> = ({ checked, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.container, checked && styles.checked]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {checked && <Ionicons name="checkmark" size={12} color={Colors.white} />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: Colors.gray[300],
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.white,
  },
  checked: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
});
