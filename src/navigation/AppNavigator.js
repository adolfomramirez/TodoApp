import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import AddTaskScreen from '../screens/AddTaskScreen';
import { ROUTES, COLORS } from '../constants';

const Stack = createStackNavigator();

/**
 * Configuración central de la navegación tipo Stack.
 * Define las tres pantallas principales de la app y los estilos
 * comunes del encabezado para mantener consistencia visual.
 */
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={ROUTES.HOME}
        screenOptions={{
          headerStyle: {
            backgroundColor: COLORS.primaryDark,
          },
          headerTintColor: COLORS.white,
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
          cardStyle: {
            backgroundColor: COLORS.background,
          },
        }}
      >
        {/* Pantalla principal: listado de tareas */}
        <Stack.Screen
          name={ROUTES.HOME}
          component={HomeScreen}
          options={{ title: '📋 Mis Tareas' }}
        />

        {/* Pantalla de detalle de una tarea seleccionada */}
        <Stack.Screen
          name={ROUTES.DETAIL}
          component={DetailScreen}
          options={{ title: 'Detalle de Tarea' }}
        />

        {/* Pantalla para agregar una nueva tarea */}
        <Stack.Screen
          name={ROUTES.ADD_TASK}
          component={AddTaskScreen}
          options={{ title: 'Nueva Tarea' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
