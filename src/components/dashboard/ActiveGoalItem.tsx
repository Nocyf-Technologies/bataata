import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Colors } from "@/theme";

interface ActiveGoalItemProps {
  title: string;
  subtitle: string;
  progress: number;
  progressColor: string;
  progressBg: string;
}

export const ActiveGoalItem: React.FC<ActiveGoalItemProps> = ({
  title,
  subtitle,
  progress,
  progressColor,
  progressBg,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      <View style={[styles.progressCircle, { borderColor: progressColor, backgroundColor: progressBg }]}>
        <Text style={[styles.progressText, { color: progress === 100 ? "#FFF" : progressColor }]}>
          {progress}%
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#EEE",
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: "#FFF",
  },
  textContainer: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1E1D21",
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 12,
    color: "#ACACAC",
  },
  progressCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  progressText: {
    fontSize: 11,
    fontWeight: "700",
  },
});
