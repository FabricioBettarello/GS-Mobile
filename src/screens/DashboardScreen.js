import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import ScreenContainer from '../components/ScreenContainer';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import StatTile from '../components/StatTile';
import RiskBadge from '../components/RiskBadge';
import TrendChart from '../components/TrendChart';
import { colors, font, spacing } from '../theme/theme';
import { useAuth } from '../context/AuthContext';
import { useFields } from '../context/FieldsContext';
import { months } from '../data/seedFields';
import { average, buildAlerts, lastValue, sortByRisk } from '../utils/fieldMetrics';

export default function DashboardScreen() {
  const { user } = useAuth();
  const { fields } = useFields();
  const navigation = useNavigation();

  const summary = useMemo(() => {
    const totalArea = fields.reduce((sum, item) => sum + (item.areaHa || 0), 0);
    const highRisk = fields.filter((item) => item.riskLevel === 'alto').length;
    const ndviValues = fields.map((item) => lastValue(item.ndviHistory));
    const avgNdvi = average(ndviValues);
    const alerts = buildAlerts(fields);
    return { totalArea, highRisk, avgNdvi, alertCount: alerts.length };
  }, [fields]);

  const ndviTrend = useMemo(() => {
    return months.map((_, index) => {
      const values = fields
        .map((field) => field.ndviHistory[index])
        .filter((value) => typeof value === 'number');
      return values.length ? Number(average(values).toFixed(2)) : 0;
    });
  }, [fields]);

  const topRisk = useMemo(() => sortByRisk(fields).slice(0, 3), [fields]);

  return (
    <ScreenContainer>
      <ScreenHeader
        title={`Olá, ${user?.name?.split(' ')[0] || 'Avaliador'}`}
        subtitle="Panorama das áreas monitoradas por satélite em tempo quase real."
      />

      <View style={styles.statsRow}>
        <StatTile label="Áreas monitoradas" value={fields.length} accent={colors.primary} />
        <StatTile
          label="Hectares totais"
          value={summary.totalArea.toLocaleString('pt-BR')}
          accent={colors.accent}
        />
      </View>
      <View style={styles.statsRow}>
        <StatTile label="NDVI médio" value={summary.avgNdvi.toFixed(2)} accent={colors.success} />
        <StatTile label="Alertas ativos" value={summary.alertCount} accent={colors.danger} />
      </View>

      <Card>
        <TrendChart
          title="NDVI médio das áreas (6 meses)"
          labels={months}
          data={ndviTrend}
          color={colors.accent}
        />
      </Card>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Áreas com maior risco</Text>
        <Pressable onPress={() => navigation.navigate('Areas')}>
          <Text style={styles.sectionLink}>Ver todas</Text>
        </Pressable>
      </View>

      {topRisk.map((field) => (
        <Pressable
          key={field.id}
          onPress={() =>
            navigation.navigate('Areas', {
              screen: 'FieldDetail',
              params: { fieldId: field.id },
            })
          }
        >
          <Card style={styles.riskCard}>
            <View style={styles.riskInfo}>
              <Text style={styles.riskName}>{field.name}</Text>
              <Text style={styles.riskMeta}>
                {field.crop} · {field.region}
              </Text>
              <View style={styles.badgeRow}>
                <RiskBadge level={field.riskLevel} type={field.riskType} />
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textFaint} />
          </Card>
        </Pressable>
      ))}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: font.lg,
    fontWeight: '700',
  },
  sectionLink: {
    color: colors.accent,
    fontSize: font.sm,
    fontWeight: '600',
  },
  riskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  riskInfo: {
    flex: 1,
  },
  riskName: {
    color: colors.text,
    fontSize: font.md,
    fontWeight: '700',
  },
  riskMeta: {
    color: colors.textMuted,
    fontSize: font.sm,
    marginTop: 2,
  },
  badgeRow: {
    marginTop: spacing.sm,
  },
});
