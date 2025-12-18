import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function AccountScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Account</Text>
          <Text style={[styles.subtitle, { color: colors.text }]}>Manage your account settings</Text>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Payment History</Text>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <TouchableOpacity style={styles.historyItem}>
              <View style={styles.historyLeft}>
                <Text style={[styles.historyTitle, { color: colors.text }]}>Cleaning Service</Text>
                <Text style={[styles.historyDate, { color: colors.text }]}>Dec 15, 2024</Text>
              </View>
              <Text style={[styles.historyAmount, { color: colors.tint }]}>$85.00</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.historyItem}>
              <View style={styles.historyLeft}>
                <Text style={[styles.historyTitle, { color: colors.text }]}>Maid Service</Text>
                <Text style={[styles.historyDate, { color: colors.text }]}>Dec 10, 2024</Text>
              </View>
              <Text style={[styles.historyAmount, { color: colors.tint }]}>$120.00</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.historyItem}>
              <View style={styles.historyLeft}>
                <Text style={[styles.historyTitle, { color: colors.text }]}>Deep Cleaning</Text>
                <Text style={[styles.historyDate, { color: colors.text }]}>Dec 5, 2024</Text>
              </View>
              <Text style={[styles.historyAmount, { color: colors.tint }]}>$200.00</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Settings</Text>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <TouchableOpacity style={styles.settingItem}>
              <Text style={[styles.settingTitle, { color: colors.text }]}>Profile Information</Text>
              <Text style={[styles.settingSubtitle, { color: colors.text }]}>Update your personal details</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <Text style={[styles.settingTitle, { color: colors.text }]}>Payment Methods</Text>
              <Text style={[styles.settingSubtitle, { color: colors.text }]}>Manage cards and payment options</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <Text style={[styles.settingTitle, { color: colors.text }]}>Notifications</Text>
              <Text style={[styles.settingSubtitle, { color: colors.text }]}>Configure app notifications</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <Text style={[styles.settingTitle, { color: colors.text }]}>Privacy & Security</Text>
              <Text style={[styles.settingSubtitle, { color: colors.text }]}>Manage privacy settings</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <Text style={[styles.settingTitle, { color: colors.text }]}>Help & Support</Text>
              <Text style={[styles.settingSubtitle, { color: colors.text }]}>Get help and contact support</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  historyLeft: {
    flex: 1,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  historyDate: {
    fontSize: 14,
    opacity: 0.7,
  },
  historyAmount: {
    fontSize: 16,
    fontWeight: '600',
  },
  settingItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  settingSubtitle: {
    fontSize: 14,
    opacity: 0.7,
  },
});
