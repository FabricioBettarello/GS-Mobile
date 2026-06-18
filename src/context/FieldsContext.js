import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS, loadItem, saveItem } from '../services/storage';
import { seedFields } from '../data/seedFields';

const FieldsContext = createContext(null);

function buildHistory(base, variation, length = 6) {
  const series = [];
  let current = base;
  for (let i = 0; i < length; i += 1) {
    const delta = (Math.random() - 0.5) * variation;
    current = Math.max(0, current + delta);
    series.push(Number(current.toFixed(2)));
  }
  return series;
}

export function FieldsProvider({ children }) {
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      const seeded = await loadItem(STORAGE_KEYS.seeded, false);
      let data = await loadItem(STORAGE_KEYS.fields, null);
      if (!seeded || data == null) {
        data = seedFields;
        await saveItem(STORAGE_KEYS.fields, data);
        await saveItem(STORAGE_KEYS.seeded, true);
      }
      if (active) {
        setFields(data);
        setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  async function persist(next) {
    setFields(next);
    await saveItem(STORAGE_KEYS.fields, next);
  }

  async function addField(input) {
    const id = `fld-${Date.now()}`;
    const ndvi = Number(input.ndvi) || 0.5;
    const moisture = Number(input.soilMoisture) || 50;
    const temperature = Number(input.temperature) || 25;
    const newField = {
      id,
      name: input.name,
      crop: input.crop,
      region: input.region,
      areaHa: Number(input.areaHa) || 0,
      latitude: Number(input.latitude) || 0,
      longitude: Number(input.longitude) || 0,
      riskLevel: input.riskLevel || 'baixo',
      riskType: input.riskType || 'Seca',
      ndviHistory: buildHistory(ndvi, 0.12),
      moistureHistory: buildHistory(moisture, 8),
      temperatureHistory: buildHistory(temperature, 3),
      precipitationHistory: buildHistory(120, 60),
      updatedAt: new Date().toISOString(),
    };
    await persist([newField, ...fields]);
    return newField;
  }

  async function updateField(id, changes) {
    const next = fields.map((item) =>
      item.id === id
        ? { ...item, ...changes, updatedAt: new Date().toISOString() }
        : item
    );
    await persist(next);
  }

  async function removeField(id) {
    const next = fields.filter((item) => item.id !== id);
    await persist(next);
  }

  function getField(id) {
    return fields.find((item) => item.id === id) || null;
  }

  const value = useMemo(
    () => ({ fields, loading, addField, updateField, removeField, getField }),
    [fields, loading]
  );

  return <FieldsContext.Provider value={value}>{children}</FieldsContext.Provider>;
}

export function useFields() {
  const context = useContext(FieldsContext);
  if (!context) {
    throw new Error('useFields deve ser usado dentro de FieldsProvider');
  }
  return context;
}
