import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import TextField from '../components/TextField';
import OptionChips from '../components/OptionChips';
import PrimaryButton from '../components/PrimaryButton';
import { colors } from '../theme/theme';
import { useFields } from '../context/FieldsContext';
import { cropOptions, riskTypeOptions } from '../data/seedFields';
import { lastValue } from '../utils/fieldMetrics';

const cropChips = cropOptions.map((item) => ({ label: item, value: item }));
const riskTypeChips = riskTypeOptions.map((item) => ({ label: item, value: item }));
const riskLevelChips = [
  { label: 'Baixo', value: 'baixo' },
  { label: 'Médio', value: 'medio' },
  { label: 'Alto', value: 'alto' },
];

export default function FieldFormScreen({ route, navigation }) {
  const { fieldId } = route.params || {};
  const { getField, addField, updateField } = useFields();
  const editing = getField(fieldId);

  const [name, setName] = useState(editing?.name || '');
  const [crop, setCrop] = useState(editing?.crop || cropOptions[0]);
  const [region, setRegion] = useState(editing?.region || '');
  const [areaHa, setAreaHa] = useState(editing ? String(editing.areaHa) : '');
  const [latitude, setLatitude] = useState(editing ? String(editing.latitude) : '');
  const [longitude, setLongitude] = useState(editing ? String(editing.longitude) : '');
  const [riskLevel, setRiskLevel] = useState(editing?.riskLevel || 'baixo');
  const [riskType, setRiskType] = useState(editing?.riskType || riskTypeOptions[0]);
  const [ndvi, setNdvi] = useState(
    editing ? String(lastValue(editing.ndviHistory)) : '0.55'
  );
  const [moisture, setMoisture] = useState(
    editing ? String(lastValue(editing.moistureHistory)) : '50'
  );
  const [temperature, setTemperature] = useState(
    editing ? String(lastValue(editing.temperatureHistory)) : '25'
  );
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (!name.trim() || !region.trim()) {
      Alert.alert('Campos obrigatórios', 'Informe ao menos o nome e a região da área.');
      return;
    }
    setSaving(true);
    if (editing) {
      await updateField(editing.id, {
        name: name.trim(),
        crop,
        region: region.trim(),
        areaHa: Number(areaHa) || 0,
        latitude: Number(latitude) || 0,
        longitude: Number(longitude) || 0,
        riskLevel,
        riskType,
      });
    } else {
      await addField({
        name: name.trim(),
        crop,
        region: region.trim(),
        areaHa,
        latitude,
        longitude,
        riskLevel,
        riskType,
        ndvi,
        soilMoisture: moisture,
        temperature,
      });
    }
    setSaving(false);
    navigation.goBack();
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScreenContainer>
        <TextField label="Nome da área" value={name} onChangeText={setName} placeholder="Fazenda Horizonte" />
        <OptionChips label="Cultura" options={cropChips} value={crop} onChange={setCrop} />
        <TextField label="Região" value={region} onChangeText={setRegion} placeholder="Sorriso - MT" />
        <TextField
          label="Área (hectares)"
          value={areaHa}
          onChangeText={setAreaHa}
          placeholder="1200"
          keyboardType="numeric"
        />
        <TextField
          label="Latitude"
          value={latitude}
          onChangeText={setLatitude}
          placeholder="-12.5453"
          keyboardType="numbers-and-punctuation"
        />
        <TextField
          label="Longitude"
          value={longitude}
          onChangeText={setLongitude}
          placeholder="-55.7211"
          keyboardType="numbers-and-punctuation"
        />
        <OptionChips
          label="Tipo de risco"
          options={riskTypeChips}
          value={riskType}
          onChange={setRiskType}
        />
        <OptionChips
          label="Nível de risco"
          options={riskLevelChips}
          value={riskLevel}
          onChange={setRiskLevel}
        />

        {!editing ? (
          <>
            <TextField
              label="NDVI inicial (0 a 1)"
              value={ndvi}
              onChangeText={setNdvi}
              placeholder="0.55"
              keyboardType="numeric"
            />
            <TextField
              label="Umidade do solo (%)"
              value={moisture}
              onChangeText={setMoisture}
              placeholder="50"
              keyboardType="numeric"
            />
            <TextField
              label="Temperatura (°C)"
              value={temperature}
              onChangeText={setTemperature}
              placeholder="25"
              keyboardType="numeric"
            />
          </>
        ) : null}

        <PrimaryButton
          label={editing ? 'Salvar alterações' : 'Cadastrar área'}
          onPress={handleSave}
          loading={saving}
        />
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
