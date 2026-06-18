import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors, font } from '../theme/theme';
import FieldsScreen from '../screens/FieldsScreen';
import FieldDetailScreen from '../screens/FieldDetailScreen';
import FieldFormScreen from '../screens/FieldFormScreen';

const Stack = createNativeStackNavigator();

const screenOptions = {
  headerStyle: { backgroundColor: colors.backgroundAlt },
  headerTintColor: colors.text,
  headerTitleStyle: { fontWeight: '700', fontSize: font.md },
  headerShadowVisible: false,
  contentStyle: { backgroundColor: colors.background },
};

export default function FieldsStack() {
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="FieldsList"
        component={FieldsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="FieldDetail"
        component={FieldDetailScreen}
        options={{ title: 'Detalhes da área' }}
      />
      <Stack.Screen
        name="FieldForm"
        component={FieldFormScreen}
        options={{ title: 'Área monitorada' }}
      />
    </Stack.Navigator>
  );
}
