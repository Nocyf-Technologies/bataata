import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

interface CheckInItemProps {
  title: string;
  date: string;
  status: "Done" | "In Progress";
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
}

export const CheckInItem: React.FC<CheckInItemProps> = ({
  title,
  date,
  status,
  icon,
}) => {
  const isDone = status === "Done";
  
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <MaterialCommunityIcons name={icon} size={28} color={isDone ? "#12B76A" : "#E57C00"} />
      </View>
      <View style={styles.content}>
        <View style={[styles.statusBadge, { backgroundColor: isDone ? "#DFF0E8" : "rgba(229, 124, 0, 0.15)" }]}>
          <Text style={[styles.statusText, { color: isDone ? "#12B76A" : "#E57C00" }]}>
            {status}
          </Text>
        </View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.date}>{date}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E6E6E6",
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: "#F9F9F9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  statusBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginBottom: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: "600",
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    color: "#383E49",
    marginBottom: 2,
  },
  date: {
    fontSize: 11,
    color: "#667085",
  },
});
