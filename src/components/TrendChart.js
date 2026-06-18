import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { colors, font, radius, spacing } from '../theme/theme';

export default function TrendChart({ title, labels, data, color = colors.primary, suffix = '' }) {
  const [width, setWidth] = useState(0);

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
      <View style={styles.chartArea} onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
        {width > 0 ? (
          <LineChart
            data={{ labels, datasets: [{ data, color: () => color }] }}
            width={width}
            height={200}
            chartConfig={chartConfig}
            bezier
            yAxisSuffix={suffix}
            style={styles.chart}
            fromZero
          />
        ) : null}
      </View>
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
  chartArea: {
    width: '100%',
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  chart: {
    borderRadius: radius.md,
    paddingRight: 0,
  },
});
