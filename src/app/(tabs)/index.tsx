import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { Colors } from "@/theme";
import {
  GoalCard,
  QuickActionItem,
  ActiveGoalItem,
  CheckInItem,
  ActivityFeedItem,
} from "@/components/dashboard";

export default function DashboardScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Goal Card Section */}
        <View style={styles.section}>
          <GoalCard
            userName="John"
            date="10th May, 2026"
            goalTitle="Read 2 Books"
            progress={20}
          />
        </View>

        {/* Quick Actions Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick actions</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.quickActionsContainer}
          >
            <QuickActionItem
              icon="microphone"
              label="Record Meeting"
              backgroundColor="rgba(64,172,14,0.12)"
            />
            <QuickActionItem
              icon="calendar-check"
              label="Check In Today"
              backgroundColor="rgba(178,71,11,0.15)"
            />
            <QuickActionItem
              icon="plus-circle-outline"
              label="Add a Goal to Achieve"
              backgroundColor="rgba(157,61,217,0.15)"
            />
            <QuickActionItem
              icon="account-group-outline"
              label="Join or add Groups"
              backgroundColor="rgba(26,57,217,0.12)"
            />
          </ScrollView>
        </View>

        {/* Active Goals Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Active Goals</Text>
          <ActiveGoalItem
            title="Start a Business"
            subtitle="Setup my sole proprietor brand"
            progress={80}
            progressColor="#12B76A"
            progressBg="#DFF0E8"
          />
          <ActiveGoalItem
            title="Join a book club"
            subtitle="Visit lagos book club"
            progress={70}
            progressColor="#F79009"
            progressBg="#FFF4E5"
          />
          <ActiveGoalItem
            title="Take my kids on a picnic"
            subtitle="Take my kids to visit santorini"
            progress={100}
            progressColor="#7256FF"
            progressBg="#7256FF"
          />
        </View>

        {/* Upcoming Check-in Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upcoming check in</Text>
          <CheckInItem
            title="Register New Business"
            date="22 Jul 2023, 11:00 PM"
            status="Done"
            icon="office-building"
          />
          <CheckInItem
            title="Get Business Loans"
            date="22 Jul 2023, 11:00 PM"
            status="In Progress"
            icon="cash-multiple"
          />
        </View>

        {/* Activity Feed Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Group activity feed</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.activityFeedContainer}
          >
            <ActivityFeedItem
              userName="Sarah"
              action="completed a milestone"
              date="10th May, 2026"
              avatar="https://i.pravatar.cc/100?u=sarah"
            />
            <ActivityFeedItem
              userName="Mike"
              action="joined the group"
              date="9th May, 2026"
              avatar="https://i.pravatar.cc/100?u=mike"
            />
          </ScrollView>
        </View>
        
        {/* Extra space for tab bar */}
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FBFBFB",
  },
  scrollContent: {
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2B2F38",
    marginBottom: 12,
  },
  quickActionsContainer: {
    gap: 8,
  },
  activityFeedContainer: {
    gap: 10,
  },
});
