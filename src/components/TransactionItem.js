import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import theme from '../constants/theme';

export default function TransactionItem({ icon, title, subtitle, amount, date, ellipse }) {
  if (!title) return null;

  return (
    <View style={styles.row}>
      <View style={styles.left}>
        <Image
          source={icon ? require(`../../assets/icons/${icon}.png`) : require('../../assets/icons/default.png')}
          style={styles.avatar}
        />
        <View style={{marginLeft: 12}}>
          <Text style={styles.title}>{title}</Text>
          <View style={styles.subtitleRow}>
            {ellipse && (
              <Image
                source={require(`../../assets/icons/${ellipse}.png`)}
                style={styles.ellipse}
              />
            )}
            <Text style={styles.subtitle}>{subtitle}</Text>
          </View>
        </View>
      </View>
      <View style={styles.right}>
        <Text style={styles.amount}>{amount}</Text>
        <Text style={styles.date}>{date}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    padding: 12,
    borderRadius: 12,
    marginBottom: 10
  },
  left: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 44, height: 44, borderRadius: 10, backgroundColor: '#222' },
  title: { color: theme.colors.text, fontWeight: '600' },

  subtitleRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  subtitle: { color: theme.colors.subtext, fontSize: 12 },
  ellipse: { width: 8, height: 8, marginRight: 6, resizeMode: 'contain' },

  right: { alignItems: 'flex-end' },
  amount: { color: theme.colors.text, fontWeight: '600' },
  date: { color: theme.colors.subtext, fontSize: 12, marginTop: 6 },
});
