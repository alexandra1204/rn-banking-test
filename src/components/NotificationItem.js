import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import theme from '../constants/theme';
import icons from '../constants/icons';

export default function NotificationItem({ item }) {
  if (!item) return null;

  const iconSource = icons[item.icon] || null;

  return (
    <View style={styles.container}>
      {iconSource ? (
        <Image source={iconSource} style={styles.icon} />
      ) : (
        <View style={styles.iconPlaceholder} />
      )}

      <View style={styles.content}>
        <Text style={styles.title}>{item.title || ''}</Text>
        {item.text && <Text style={styles.text}>{item.text}</Text>}
        {item.amount && (
          <Text
            style={[
              styles.amount,
              item.amount.includes('+')
                ? styles.amountPositive
                : styles.amountNegative,
            ]}
          >
            {item.amount}
          </Text>
        )}
        {item.details && <Text style={styles.details}>{item.details}</Text>}
        <Text style={styles.date}>{item.date || ''}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: theme.colors.card,
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    marginRight: 12,
  },
  iconPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: 10,
    marginRight: 12,
    backgroundColor: '#2a2a2a',
  },
  content: {
    flex: 1,
  },
  title: {
    color: theme.colors.text,
    fontWeight: '600',
    fontSize: 16,
    marginBottom: 4,
  },
  text: {
    color: theme.colors.subtext,
    fontSize: 14,
    lineHeight: 18,
    marginBottom: 4,
  },
  details: {
    color: theme.colors.subtext,
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 4,
  },
  date: {
    color: theme.colors.subtext2,
    fontSize: 12,
  },
  amount: {
    fontWeight: '700',
    fontSize: 16,
    marginTop: 4,
  },
  amountPositive: {
    color: theme.colors.accent,
  },
  amountNegative: {
    color: '#ff6b6b',
  },
});
