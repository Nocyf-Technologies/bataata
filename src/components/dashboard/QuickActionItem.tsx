import React from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";
import { Colors } from "@/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";

interface QuickActionItemProps {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  label: string;
  backgroundColor: string;
  onPress?: () => void;
}

export const QuickActionItem: React.FC<QuickActionItemProps> = ({
  icon,
  label,
  backgroundColor,
  onPress,
}) => {
  return (
    <TouchableOpacity 
      style={[styles.container, { backgroundColor }]} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.iconContainer}>
        <MaterialCommunityIcons name={icon} size={24} color="#383E49" />
      </View>
      <Text style={styles.label} numberOfLines={2}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 80,
    height: 90,
    borderRadius: 12,
    padding: 10,
    justifyContent: "space-between",
  },
  iconContainer: {
    width: 24,
    height: 24,
  },
  label: {
    fontSize: 10,
    color: "#383E49",
    fontWeight: "500",
    lineHeight: 12,
  },
});
