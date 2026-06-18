import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { colors, font, radius, spacing } from '../theme/theme';

const screenWidth = Dimensions.get('window').width;

export default function TrendChart({ title, labels, data, color = colors.primary, suffix = '' }) {
  const chartConfig = {
    backgroundGradientFrom: colors.surface,
    backgroundGradientTo: colors.surface,
    decimalPlaces: 1,
    color: () => color,
    labelColor: () => colors.textMuted,
    propsForDots: {
      r: '4',
      strokeWidth: '2',
      stroke: color,
    },
    propsForBackgroundLines: {
      stroke: colors.border,
    },
  };

  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>{title}</Text>
      <LineChart
        data={{ labels, datasets: [{ data, color: () => color }] }}
        width={screenWidth - spacing.lg * 2 - spacing.lg * 2}
        height={200}
        chartConfig={chartConfig}
        bezier
        yAxisSuffix={suffix}
        style={styles.chart}
        fromZero
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: font.md,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  chart: {
    borderRadius: radius.md,
    marginLeft: -spacing.sm,
  },
});
