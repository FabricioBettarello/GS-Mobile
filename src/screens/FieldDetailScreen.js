import React from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import Card from '../components/Card';
import StatTile from '../components/StatTile';
import RiskBadge from '../components/RiskBadge';
import TrendChart from '../components/TrendChart';
import PrimaryButton from '../components/PrimaryButton';
import { colors, font, spacing } from '../theme/theme';
import { useFields } from '../context/FieldsContext';
import { months } from '../data/seedFields';
import { formatDate, lastValue, ndviStatus } from '../utils/fieldMetrics';

export default function FieldDetailScreen({ route, navigation }) {
  const { fieldId } = route.params;
  const { getField, removeField } = useFields();
  const field = getField(fieldId);

  if (!field) {
    return (
      <ScreenContainer>
        <Card>
          <Text style={styles.missing}>Esta área não está mais disponível.</Text>
        </Card>
      </ScreenContainer>
    );
  }

  const ndvi = lastValue(field.ndviHistory);
  const moisture = lastValue(field.moistureHistory);
  const temperature = lastValue(field.temperatureHistory);
  const precipitation = lastValue(field.precipitationHistory);
  const status = ndviStatus(ndvi);

  function confirmRemove() {
    Alert.alert(
      'Remover área',
      `Deseja remover "${field.name}"? Esta ação não pode ser desfeita.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: async () => {
            await removeField(field.id);
            navigation.goBack();
          },
        },
      ]
    );
  }

  return (
    <ScreenContainer>
      <Card>
        <Text style={styles.name}>{field.name}</Text>
        <Text style={styles.meta}>
          {field.crop} · {field.region}
        </Text>
        <View style={styles.badgeRow}>
          <RiskBadge level={field.riskLevel} type={field.riskType} />
        </View>
        <View style={[styles.statusPill, { borderColor: status.color }]}>
          <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
        </View>
        <Text style={styles.updated}>Atualizado em {formatDate(field.updatedAt)}</Text>
      </Card>

      <View style={styles.statsRow}>
        <StatTile label="NDVI atual" value={ndvi.toFixed(2)} accent={colors.accent} />
        <StatTile label="Umidade do solo" value={moisture.toFixed(0)} unit="%" accent={colors.primary} />
      </View>
      <View style={styles.statsRow}>
        <StatTile label="Temperatura" value={temperature.toFixed(0)} unit="°C" accent={colors.warning} />
        <StatTile label="Precipitação" value={precipitation.toFixed(0)} unit="mm" accent={colors.success} />
      </View>

      <Card>
        <Text style={styles.geoTitle}>Localização (satélite)</Text>
        <View style={styles.geoRow}>
          <Text style={styles.geoLabel}>Latitude</Text>
          <Text style={styles.geoValue}>{field.latitude.toFixed(4)}</Text>
        </View>
        <View style={styles.geoRow}>
          <Text style={styles.geoLabel}>Longitude</Text>
          <Text style={styles.geoValue}>{field.longitude.toFixed(4)}</Text>
        </View>
        <View style={styles.geoRow}>
          <Text style={styles.geoLabel}>Área</Text>
          <Text style={styles.geoValue}>{field.areaHa.toLocaleString('pt-BR')} ha</Text>
        </View>
      </Card>

      <Card>
        <TrendChart title="NDVI" labels={months} data={field.ndviHistory} color={colors.accent} />
      </Card>
      <Card>
        <TrendChart
          title="Umidade do solo (%)"
          labels={months}
          data={field.moistureHistory}
          color={colors.primary}
        />
      </Card>
      <Card>
        <TrendChart
          title="Temperatura de superfície (°C)"
          labels={months}
          data={field.temperatureHistory}
          color={colors.warning}
        />
      </Card>
      <Card>
        <TrendChart
          title="Precipitação (mm)"
          labels={months}
          data={field.precipitationHistory}
          color={colors.success}
        />
      </Card>

      <PrimaryButton
        label="Editar área"
        onPress={() => navigation.navigate('FieldForm', { fieldId: field.id })}
      />
      <PrimaryButton label="Remover área" variant="danger" onPress={confirmRemove} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  name: {
    color: colors.text,
    fontSize: font.xl,
    fontWeight: '800',
  },
  meta: {
    color: colors.textMuted,
    fontSize: font.sm,
    marginTop: 2,
  },
  badgeRow: {
    marginTop: spacing.md,
  },
  statusPill: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    marginTop: spacing.sm,
  },
  statusText: {
    fontSize: font.xs,
    fontWeight: '700',
  },
  updated: {
    color: colors.textFaint,
    fontSize: font.xs,
    marginTop: spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  geoTitle: {
    color: colors.text,
    fontSize: font.md,
    fontWeight: '700',
    marginBottom: spacing.md,
  },
  geoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  geoLabel: {
    color: colors.textMuted,
    fontSize: font.sm,
  },
  geoValue: {
    color: colors.text,
    fontSize: font.sm,
    fontWeight: '600',
  },
  missing: {
    color: colors.textMuted,
    fontSize: font.md,
    textAlign: 'center',
  },
});
