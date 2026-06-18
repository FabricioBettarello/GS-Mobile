const riskWeight = { baixo: 1, medio: 2, alto: 3 };

export function lastValue(series) {
  if (!Array.isArray(series) || series.length === 0) return 0;
  return series[series.length - 1];
}

export function average(series) {
  if (!Array.isArray(series) || series.length === 0) return 0;
  const total = series.reduce((sum, item) => sum + item, 0);
  return total / series.length;
}

export function trendDelta(series) {
  if (!Array.isArray(series) || series.length < 2) return 0;
  return series[series.length - 1] - series[series.length - 2];
}

export function formatDate(iso) {
  try {
    const date = new Date(iso);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  } catch (error) {
    return '--';
  }
}

export function ndviStatus(value) {
  if (value >= 0.66) return { label: 'Vegetação saudável', color: '#3DDC97' };
  if (value >= 0.45) return { label: 'Vegetação moderada', color: '#FFB454' };
  return { label: 'Vegetação em estresse', color: '#FF5470' };
}

export function sortByRisk(fields) {
  return [...fields].sort(
    (a, b) => (riskWeight[b.riskLevel] || 0) - (riskWeight[a.riskLevel] || 0)
  );
}

export function buildAlerts(fields) {
  const alerts = [];
  fields.forEach((field) => {
    const moisture = lastValue(field.moistureHistory);
    const ndvi = lastValue(field.ndviHistory);
    const temperature = lastValue(field.temperatureHistory);
    const precipitation = lastValue(field.precipitationHistory);

    if (field.riskLevel === 'alto') {
      alerts.push({
        id: `${field.id}-risk`,
        fieldId: field.id,
        fieldName: field.name,
        level: 'alto',
        title: `Risco alto de ${field.riskType.toLowerCase()}`,
        description: `${field.region} exige ação imediata de mitigação.`,
      });
    }
    if (moisture < 35) {
      alerts.push({
        id: `${field.id}-moisture`,
        fieldId: field.id,
        fieldName: field.name,
        level: 'medio',
        title: 'Umidade do solo crítica',
        description: `Umidade em ${moisture.toFixed(0)}%. Avaliar irrigação.`,
      });
    }
    if (ndvi < 0.45) {
      alerts.push({
        id: `${field.id}-ndvi`,
        fieldId: field.id,
        fieldName: field.name,
        level: 'medio',
        title: 'NDVI abaixo do ideal',
        description: `Índice de vegetação em ${ndvi.toFixed(2)}.`,
      });
    }
    if (temperature <= 6) {
      alerts.push({
        id: `${field.id}-frost`,
        fieldId: field.id,
        fieldName: field.name,
        level: 'alto',
        title: 'Possível geada',
        description: `Temperatura de superfície em ${temperature.toFixed(0)}°C.`,
      });
    }
    if (precipitation > 250) {
      alerts.push({
        id: `${field.id}-flood`,
        fieldId: field.id,
        fieldName: field.name,
        level: 'medio',
        title: 'Acúmulo de chuva elevado',
        description: `Precipitação em ${precipitation.toFixed(0)} mm no período.`,
      });
    }
  });
  return alerts;
}
