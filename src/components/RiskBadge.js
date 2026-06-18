import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { font, radius, riskLevels, spacing } from '../theme/theme';

export default function RiskBadge({ level, type }) {
  const config = riskLevels[level] || riskLevels.baixo;
  const text = type ? `${type} · ${config.label}` : config.label;
  return (
    <View style={[styles.badge, { borderColor: config.color, backgroundColor: `${config.color}22` }]}>
      <View style={[styles.dot, { backgroundColor: config.color }]} />
      <Text style={[styles.text, { color: config.color }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: spacing.sm,
  },
  text: {
    fontSize: font.xs,
    fontWeight: '700',
  },
});
