import React from 'react';
import { SafeAreaView, View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import theme from '../constants/theme';
import TransactionItem from '../components/TransactionItem';
import Icon from '../components/Icon';

import button2 from '../../assets/icons/button2.png';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.root}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

        {/* ====== TOP BAR ====== */}
        <View style={styles.topRow}>
          <View style={styles.userRow}>
            <Icon name="profile" size={16} style={{ marginRight: 8 }} />
            <Text style={styles.user}>Charlotte</Text>
            <Image source={button2} style={styles.userBtn} />
          </View>
          <Icon name="iconWrap" size={20} />
        </View>

        {/* ====== MENU ICONS ====== */}
        <View style={styles.menuRow}>
          <View style={styles.menuItem}>
            <Icon name="travel" size={25} />
            <Text style={styles.menuText}>Travel</Text>
          </View>
          <View style={styles.menuItem}>
            <Icon name="delivery" size={25} />
            <Text style={styles.menuText}>Delivery</Text>
          </View>
          <View style={styles.menuItem}>
            <Icon name="bonuses" size={25} />
            <Text style={styles.menuText}>Bonuses</Text>
          </View>
          <View style={styles.menuItem}>
            <Icon name="support" size={25} />
            <Text style={styles.menuText}>Support</Text>
          </View>
        </View>

        {/* ====== BALANCE CARDS ====== */}
        <View style={styles.balanceCards}>
          <View style={styles.balanceCard}>
            <View style={styles.cardTopRow}>
              <Icon name="mastercard" size={20} style={[styles.cardLogo, {color: '#FE5900'}]} />
            </View>
            <Text style={styles.balanceLabel}>$4,098.12</Text>
            <Text style={styles.balanceSub}>Debit •• 4385</Text>
          </View>

          <View style={styles.balanceCard}>
            <View style={styles.cardTopRow}>
              <Icon name="mastercard" size={20} style={[styles.cardLogo, {color: '#FE5900'}]} />
            </View>
            <Text style={styles.balanceLabel}>$14.71</Text>
            <Text style={styles.balanceSub}>Virtual •• 9081</Text>
          </View>

          {/* ====== ADD NEW CARD ====== */}
          <TouchableOpacity style={styles.addCard}>
            <Text style={styles.addCardPlus}>+</Text>
          </TouchableOpacity>
        </View>

        {/* ====== EXPENSES ====== */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Expenses in <Text style={{color: theme.colors.accent}}>June</Text></Text>
            <Text style={styles.sectionRight}>$5,091</Text>
          </View>

          <View style={styles.progressRow}>
            <View style={[styles.progressSegment, {flex: 2, opacity: 0.3}]} />
            <View style={[styles.progressSegment, {flex: 2, opacity: 0.5}]} />
            <View style={[styles.progressSegment, {flex: 1, opacity: 0.7}]} />
            <View style={[styles.progressSegment, {flex: 1, opacity: 0.9}]} />
          </View>
        </View>

        {/* ====== TRANSACTIONS ====== */}
        <View style={styles.section}>
          <Text style={styles.listTitle}>Today</Text>
          <TransactionItem icon="Avatar" title="Matthew Billson" subtitle="Money Transfer" amount="$56.19" date="Jun 9, 12:08" ellipse="Ellipse6" />

          <Text style={[styles.listTitle, {marginTop: 16}]}>Yesterday</Text>
          <TransactionItem icon="Avatar (1)" title="Starbucks" subtitle="Food" amount="$122.47" date="Jun 8, 19:21" ellipse="Ellipse1" />
          <TransactionItem icon="Avatar (2)" title="Netflix" subtitle="Entertainment" amount="$13.17" date="Jun 8, 08:53" ellipse="Ellipse2" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.colors.bg },
  container: { paddingHorizontal: 16 },

  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 16 },
  userRow: { flexDirection: 'row', alignItems: 'center' },
  user: { color: theme.colors.text, fontSize: 18, fontWeight: '600' },
  userBtn: { width: 16, height: 12, marginLeft: 8, resizeMode: 'contain' },

  menuRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 24 },
  menuItem: { alignItems: 'center' },
  menuText: { color: theme.colors.text, fontSize: 12, marginTop: 4 },

  balanceCards: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap' },
  balanceCard: { backgroundColor: theme.colors.card, padding: 16, borderRadius: 12, width: '38%' },
  cardTopRow: { alignItems: 'flex-start' },
  cardLogo: { marginBottom: 8 },
  balanceLabel: { color: theme.colors.accent, fontSize: 18, fontWeight: '700' },
  balanceSub: { color: theme.colors.subtext, marginTop: 4, fontSize: 12 },

  addCard: {
    backgroundColor: theme.colors.subtext + '20',
    width: '20%',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  addCardPlus: { fontSize: 28, fontWeight: '700', color: theme.colors.text },

  section: { marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { color: theme.colors.text, fontSize: 16, fontWeight: '600' },
  sectionRight: { color: theme.colors.subtext, fontSize: 14 },
  progressRow: { flexDirection: 'row', height: 6, borderRadius: 3, overflow: 'hidden', gap: 2 },
  progressSegment: { backgroundColor: theme.colors.accent, borderRadius: 1 },
  listTitle: { color: theme.colors.subtext, marginBottom: 8, fontSize: 14 },
});
