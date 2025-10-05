import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import theme from '../constants/theme';
import NotificationItem from '../components/NotificationItem';

import button from '../../assets/icons/button.png';
import button1 from '../../assets/icons/button1.png';

const tabs = ['All', 'Payments', 'System', 'Delivery', 'Travel'];

const notificationsByDate = [
  {
    dateLabel: 'Today, 17 June',
    data: [
      {
        id: 'n1',
        title: 'Received from Anna',
        amount: '+ $110',
        type: 'Payments',
        icon: 'Avatar3',
        date: '17 June 2025, 17:49 · Payments',
        details: 'Debit •• 4385\n$4,098.12',
      },
    ],
  },
  {
    dateLabel: 'Yesterday, 16 June',
    data: [
      {
        id: 'n2',
        title: 'See our limited offer!',
        text: "Would you like to visit new countries?\nMaybe it's your time!",
        type: 'Travel',
        icon: 'Icon',
        date: '16 June 2025, 23:08 · Travel',
      },
      {
        id: 'n3',
        title: 'Sent to •• 2041',
        amount: '- $14.62',
        type: 'Payments',
        icon: 'Icon1',
        date: '16 June 2025, 06:18 · Payments',
        details: 'Debit •• 4385\n$3,987.5',
      },
    ],
  },
  {
    dateLabel: '24 March, 2025',
    data: [
      {
        id: 'n4',
        title: 'New login into account',
        text: 'You have logged in from a new location:\niOS 26.0.1 · 109.255.84.7 · Spain',
        type: 'Security',
        icon: 'Icon2',
        date: '24 March 2025, 15:44 · Security',
      },
    ],
  },
];

export default function NotificationsScreen() {
  const [activeTab, setActiveTab] = useState('All');

  const filteredData = notificationsByDate
    .map(section => ({
      ...section,
      data:
        activeTab === 'All'
          ? section.data
          : section.data.filter(item => item.type === activeTab),
    }))
    .filter(section => section.data.length > 0);

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.container}>

        {/* head */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerButton}>
            <Image source={button} style={styles.headerIcon} />
          </TouchableOpacity>

          <Text style={styles.title}>Notifications</Text>

          <TouchableOpacity style={styles.headerButton}>
            <Image source={button1} style={styles.headerIcon} />
          </TouchableOpacity>
        </View>

        {/* Tabs */}
        <View style={styles.tabsWrapper}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabsContent}
          >
            {tabs.map(tab => (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={[styles.tab, activeTab === tab && styles.tabActive]}
              >
                <Text
                  style={[
                    styles.tabText,
                    activeTab === tab && styles.tabTextActive,
                  ]}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Notifications list with sections */}
        <FlatList
          data={filteredData}
          keyExtractor={(section, index) => `section-${index}`}
          renderItem={({ item: section }) => (
            <View>
              {/* Заголовок даты */}
              <Text style={styles.sectionTitle}>{section.dateLabel}</Text>
              <View style={styles.sectionDivider} />
              {section.data.map(notif => (
                <NotificationItem key={notif.id} item={notif} />
              ))}
            </View>
          )}
          showsVerticalScrollIndicator={false}
          style={styles.list}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.bg,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  headerButton: {
    padding: 8,
  },
  headerIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  title: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    flex: 1,
  },

  tabsWrapper: {
    marginBottom: 16,
  },
  tabsContent: {
    paddingRight: 16,
    minWidth: '100%',
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 16,
  },
  tabActive: {
    backgroundColor: 'rgba(254, 89, 0, 0.1)',
  },
  tabText: {
    color: theme.colors.subtext,
    fontSize: 14,
    fontWeight: '500',
  },
  tabTextActive: {
    color: theme.colors.accent,
  },

  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 16,
  },

  sectionTitle: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 4,
  },
  sectionDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.colors.subtext,
    opacity: 0.3,
    marginBottom: 8,
  },
});
