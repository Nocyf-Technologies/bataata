import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

interface ActivityFeedItemProps {
  userName: string;
  action: string;
  date: string;
  avatar: string;
}

export const ActivityFeedItem: React.FC<ActivityFeedItemProps> = ({
  userName,
  action,
  date,
  avatar,
}) => {
  return (
    <View style={styles.container}>
      <Image source={{ uri: avatar }} style={styles.avatar} />
      <View style={styles.content}>
        <Text style={styles.actionText} numberOfLines={1}>
          {userName} {action}
        </Text>
        <Text style={styles.dateText}>{date}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F4F4F4",
    padding: 10,
    borderRadius: 30,
    marginRight: 10,
    minWidth: 180,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  content: {
    flex: 1,
  },
  actionText: {
    fontSize: 12,
    color: "#737375",
    fontWeight: "500",
  },
  dateText: {
    fontSize: 9,
    color: "#AFB2B8",
  },
});
