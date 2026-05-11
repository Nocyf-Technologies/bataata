import React from "react";
import { View, Text, StyleSheet, Image, Dimensions } from "react-native";
import { Colors } from "@/theme";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

interface GoalCardProps {
  userName: string;
  date: string;
  goalTitle: string;
  progress: number;
}

export const GoalCard: React.FC<GoalCardProps> = ({
  userName,
  date,
  goalTitle,
  progress,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.avatarContainer}>
            <Image
              source={{ uri: "https://i.pravatar.cc/100?u=" + userName }}
              style={styles.avatar}
            />
          </View>
          <View>
            <Text style={styles.welcomeText}>Welcome {userName} 👋</Text>
            <Text style={styles.dateText}>{date}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.notificationBtn}>
          <Ionicons name="notifications-outline" size={24} color="#F5F5F7" />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View>
          <Text style={styles.goalLabel}>Primary goal for the day</Text>
          <Text style={styles.goalTitle}>{goalTitle}</Text>
        </View>
        
        <View style={styles.progressContainer}>
          <View style={styles.progressCircle}>
             <Text style={styles.progressText}>{progress}%</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

// Placeholder TouchableOpacity since I forgot to import it
import { TouchableOpacity } from "react-native";

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#232329",
    borderRadius: 20,
    padding: 20,
    width: width - 32,
    height: 200,
    justifyContent: "space-between",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#444",
  },
  avatar: {
    width: "100%",
    height: "100%",
  },
  welcomeText: {
    color: "#F5F5F7",
    fontSize: 16,
    fontWeight: "700",
  },
  dateText: {
    color: "#D0D3D9",
    fontSize: 10,
  },
  notificationBtn: {
    padding: 4,
  },
  content: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  goalLabel: {
    color: "#F0F1F3",
    fontSize: 12,
    marginBottom: 4,
  },
  goalTitle: {
    color: "#F5F5F7",
    fontSize: 28,
    fontWeight: "700",
  },
  progressContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  progressCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(240, 68, 56, 0.2)",
    borderWidth: 4,
    borderColor: "#F04438",
    alignItems: "center",
    justifyContent: "center",
  },
  progressText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
});
