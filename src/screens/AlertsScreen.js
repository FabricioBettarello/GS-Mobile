import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import ScreenContainer from '../components/ScreenContainer';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import { colors, font, radius, riskLevels, spacing } from '../theme/theme';
import { useFields } from '../context/FieldsContext';
import { buildAlerts } from '../utils/fieldMetrics';

const order = { alto: 0, medio: 1, baixo: 2 };

export default function AlertsScreen() {
  const { fields } = useFields();
  const navigation = useNavigation();

  const alerts = useMemo(() => {
    return buildAlerts(fields).sort((a, b) => order[a.level] - order[b.level]);
  }, [fields]);

  const high = alerts.filter((item) => item.level === 'alto').length;
  const medium = alerts.filter((item) => item.level === 'medio').length;

  return (
    <ScreenContainer>
      <ScreenHeader
        title="Alertas"
        subtitle="Previsões de desastres e anomalias detectadas pelos dados de satélite."
      />

      <View style={styles.summaryRow}>
        <View style={[styles.summaryTile, { borderColor: colors.danger }]}>
          <Text style={[styles.summaryValue, { color: colors.danger }]}>{high}</Text>
          <Text style={styles.summaryLabel}>Risco alto</Text>
        </View>
        <View style={[styles.summaryTile, { borderColor: colors.warning }]}>
          <Text style={[styles.summaryValue, { color: colors.warning }]}>{medium}</Text>
          <Text style={styles.summaryLabel}>Atenção</Text>
        </View>
      </View>

      {alerts.length === 0 ? (
        <Card style={styles.empty}>
          <Ionicons name="checkmark-circle-outline" size={36} color={colors.success} />
          <Text style={styles.emptyText}>Nenhum alerta ativo no momento.</Text>
        </Card>
      ) : (
        alerts.map((alert) => {
          const config = riskLevels[alert.level] || riskLevels.baixo;
          return (
            <Pressable
              key={alert.id}
              onPress={() =>
                navigation.navigate('Areas', {
                  screen: 'FieldDetail',
                  params: { fieldId: alert.fieldId },
                })
              }
            >
              <Card style={styles.alertCard}>
                <View style={[styles.iconWrap, { backgroundColor: `${config.color}22` }]}>
                  <Ionicons name="warning" size={20} color={config.color} />
                </View>
                <View style={styles.alertBody}>
                  <Text style={styles.alertTitle}>{alert.title}</Text>
                  <Text style={styles.alertDesc}>{alert.description}</Text>
                  <Text style={styles.alertField}>{alert.fieldName}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textFaint} />
              </Card>
            </Pressable>
          );
        })
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  summaryRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  summaryTile: {
    flex: 1,
    borderWidth: 1,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    padding: spacing.md,
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: font.xxl,
    fontWeight: '800',
  },
  summaryLabel: {
    color: colors.textMuted,
    fontSize: font.xs,
    marginTop: spacing.xs,
  },
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertBody: {
    flex: 1,
  },
  alertTitle: {
    color: colors.text,
    fontSize: font.md,
    fontWeight: '700',
  },
  alertDesc: {
    color: colors.textMuted,
    fontSize: font.sm,
    marginTop: 2,
  },
  alertField: {
    color: colors.accent,
    fontSize: font.xs,
    fontWeight: '600',
    marginTop: spacing.sm,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    gap: spacing.sm,
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: font.sm,
  },
});
