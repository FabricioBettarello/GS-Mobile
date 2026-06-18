import React, { useEffect, useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenContainer from '../components/ScreenContainer';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import PrimaryButton from '../components/PrimaryButton';
import { colors, font, radius, spacing } from '../theme/theme';
import { useAuth } from '../context/AuthContext';
import { STORAGE_KEYS, loadItem, saveItem } from '../services/storage';

const team = [
  { name: 'Fabricio Bettarello', rm: '554638' },
  { name: 'Enzo Miletta', rm: '98677' },
  { name: 'Vitor Victorino Couto', rm: '554965' },
];

export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const [alertsEnabled, setAlertsEnabled] = useState(true);

  useEffect(() => {
    (async () => {
      const settings = await loadItem(STORAGE_KEYS.settings, { alertsEnabled: true });
      setAlertsEnabled(settings.alertsEnabled);
    })();
  }, []);

  async function toggleAlerts(value) {
    setAlertsEnabled(value);
    await saveItem(STORAGE_KEYS.settings, { alertsEnabled: value });
  }

  return (
    <ScreenContainer>
      <ScreenHeader title="Perfil" subtitle="Conta, preferências e equipe do projeto." />

      <Card style={styles.userCard}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={28} color={colors.accent} />
        </View>
        <View style={styles.flex}>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
        </View>
      </Card>

      <Text style={styles.sectionTitle}>Preferências</Text>
      <Card>
        <View style={styles.settingRow}>
          <View style={styles.flex}>
            <Text style={styles.settingTitle}>Notificações de alerta</Text>
            <Text style={styles.settingDesc}>Receber avisos de risco das áreas monitoradas.</Text>
          </View>
          <Switch
            value={alertsEnabled}
            onValueChange={toggleAlerts}
            trackColor={{ false: colors.border, true: colors.accentDark }}
            thumbColor={colors.white}
          />
        </View>
      </Card>

      <Text style={styles.sectionTitle}>Equipe</Text>
      <Card>
        {team.map((member, index) => (
          <View
            key={member.rm}
            style={[styles.memberRow, index < team.length - 1 && styles.memberDivider]}
          >
            <View style={styles.flex}>
              <Text style={styles.memberName}>{member.name}</Text>
              <Text style={styles.memberRm}>RM {member.rm}</Text>
            </View>
            <Ionicons name="school-outline" size={18} color={colors.textFaint} />
          </View>
        ))}
      </Card>

      <Text style={styles.sectionTitle}>Sobre</Text>
      <Card>
        <Text style={styles.aboutText}>
          OrbitaAgro · Global Solution Mobile Development e IoT. Solução de monitoramento
          agrícola e previsão de desastres a partir de dados de satélite.
        </Text>
      </Card>

      <PrimaryButton label="Sair da conta" variant="danger" onPress={signOut} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userName: {
    color: colors.text,
    fontSize: font.lg,
    fontWeight: '700',
  },
  userEmail: {
    color: colors.textMuted,
    fontSize: font.sm,
    marginTop: 2,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: font.md,
    fontWeight: '700',
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  settingTitle: {
    color: colors.text,
    fontSize: font.md,
    fontWeight: '600',
  },
  settingDesc: {
    color: colors.textMuted,
    fontSize: font.xs,
    marginTop: 2,
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  memberDivider: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  memberName: {
    color: colors.text,
    fontSize: font.md,
    fontWeight: '600',
  },
  memberRm: {
    color: colors.textMuted,
    fontSize: font.sm,
    marginTop: 2,
  },
  aboutText: {
    color: colors.textMuted,
    fontSize: font.sm,
    lineHeight: 20,
  },
});
