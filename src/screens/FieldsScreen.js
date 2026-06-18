import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import ScreenContainer from '../components/ScreenContainer';
import Card from '../components/Card';
import RiskBadge from '../components/RiskBadge';
import { colors, font, radius, spacing } from '../theme/theme';
import { useFields } from '../context/FieldsContext';
import { lastValue } from '../utils/fieldMetrics';
import { cropOptions } from '../data/seedFields';

export default function FieldsScreen() {
  const { fields } = useFields();
  const navigation = useNavigation();
  const [filter, setFilter] = useState('Todas');

  const filterOptions = ['Todas', ...cropOptions];
  const visible = filter === 'Todas' ? fields : fields.filter((item) => item.crop === filter);

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <View style={styles.flex}>
          <Text style={styles.title}>Áreas monitoradas</Text>
          <Text style={styles.subtitle}>{fields.length} áreas cadastradas</Text>
        </View>
        <Pressable
          style={styles.addButton}
          onPress={() => navigation.navigate('FieldForm', { fieldId: null })}
        >
          <Ionicons name="add" size={24} color={colors.white} />
        </Pressable>
      </View>

      <View style={styles.filterRow}>
        {filterOptions.map((option) => {
          const selected = option === filter;
          return (
            <Pressable
              key={option}
              onPress={() => setFilter(option)}
              style={[styles.filterChip, selected && styles.filterChipActive]}
            >
              <Text style={[styles.filterText, selected && styles.filterTextActive]}>
                {option}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {visible.length === 0 ? (
        <Card style={styles.empty}>
          <Ionicons name="leaf-outline" size={32} color={colors.textFaint} />
          <Text style={styles.emptyText}>Nenhuma área para este filtro.</Text>
        </Card>
      ) : (
        visible.map((field) => (
          <Pressable
            key={field.id}
            onPress={() => navigation.navigate('FieldDetail', { fieldId: field.id })}
          >
            <Card style={styles.card}>
              <View style={styles.cardTop}>
                <Text style={styles.name}>{field.name}</Text>
                <Ionicons name="chevron-forward" size={20} color={colors.textFaint} />
              </View>
              <Text style={styles.meta}>
                {field.crop} · {field.region}
              </Text>
              <View style={styles.cardBottom}>
                <RiskBadge level={field.riskLevel} type={field.riskType} />
                <Text style={styles.ndvi}>NDVI {lastValue(field.ndviHistory).toFixed(2)}</Text>
              </View>
            </Card>
          </Pressable>
        ))
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  flex: {
    flex: 1,
  },
  title: {
    color: colors.text,
    fontSize: font.xxl,
    fontWeight: '800',
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: font.sm,
    marginTop: spacing.xs,
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  filterChip: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  filterChipActive: {
    borderColor: colors.accent,
    backgroundColor: `${colors.accent}22`,
  },
  filterText: {
    color: colors.textMuted,
    fontSize: font.xs,
    fontWeight: '600',
  },
  filterTextActive: {
    color: colors.accent,
  },
  card: {
    marginBottom: spacing.md,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    color: colors.text,
    fontSize: font.lg,
    fontWeight: '700',
    flex: 1,
  },
  meta: {
    color: colors.textMuted,
    fontSize: font.sm,
    marginTop: 2,
    marginBottom: spacing.md,
  },
  cardBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ndvi: {
    color: colors.text,
    fontSize: font.sm,
    fontWeight: '700',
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
