import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, font, radius, spacing } from '../theme/theme';

export default function StatTile({ label, value, unit, accent = colors.primary }) {
  return (
    <View style={styles.tile}>
      <View style={[styles.accentBar, { backgroundColor: accent }]} />
      <Text style={styles.value}>
        {value}
        {unit ? <Text style={styles.unit}> {unit}</Text> : null}
      </Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
    padding: spacing.md,
    minWidth: 140,
    overflow: 'hidden',
  },
  accentBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },
  value: {
    color: colors.text,
    fontSize: font.xl,
    fontWeight: '800',
  },
  unit: {
    color: colors.textMuted,
    fontSize: font.sm,
    fontWeight: '600',
  },
  label: {
    color: colors.textMuted,
    fontSize: font.xs,
    marginTop: spacing.xs,
  },
});
