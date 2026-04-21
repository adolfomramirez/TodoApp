import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import TaskCard from '../components/TaskCard';
import EmptyState from '../components/EmptyState';
import { loadTasks, saveTasks } from '../storage/taskStorage';
import { COLORS, ROUTES } from '../constants';

/**
 * Pantalla principal: Listado de tareas.
 *
 * Responsabilidades:
 * - Cargar tareas desde AsyncStorage al montar y al volver a enfocarse
 * - Mostrar la lista usando el componente TaskCard
 * - Permitir eliminar una tarea con confirmación
 * - Navegar a la pantalla de detalle o de agregar tarea
 */
export default function HomeScreen({ navigation }) {
  const [tasks, setTasks] = useState([]);

  /**
   * useFocusEffect se ejecuta cada vez que esta pantalla queda en foco.
   * Así, si el usuario agrega o edita una tarea y regresa,
   * la lista se refresca automáticamente.
   */
  useFocusEffect(
    useCallback(() => {
      fetchTasks();
    }, [])
  );

  /**
   * Carga las tareas guardadas en AsyncStorage y las coloca en el estado.
   */
  const fetchTasks = async () => {
    const stored = await loadTasks();
    setTasks(stored);
  };

  /**
   * Solicita confirmación antes de eliminar y luego actualiza
   * el estado y AsyncStorage sin la tarea eliminada.
   */
  const handleDelete = (id) => {
    Alert.alert(
      'Eliminar tarea',
      '¿Estás seguro de que deseas eliminar esta tarea?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            const updated = tasks.filter((t) => t.id !== id);
            setTasks(updated);
            await saveTasks(updated);
          },
        },
      ]
    );
  };

  /**
   * Navega a la pantalla de detalle pasando el objeto de tarea completo.
   */
  const handlePress = (task) => {
    navigation.navigate(ROUTES.DETAIL, { task });
  };

  /**
   * Contador de tareas por estado para el resumen superior.
   */
  const pendingCount = tasks.filter((t) => t.status === 'Pendiente').length;
  const completedCount = tasks.filter((t) => t.status === 'Completada').length;

  return (
    <View style={styles.container}>

      {/* Resumen de estadísticas */}
      {tasks.length > 0 && (
        <View style={styles.statsRow}>
          <View style={[styles.statBox, { borderLeftColor: COLORS.warning }]}>
            <Text style={styles.statNumber}>{pendingCount}</Text>
            <Text style={styles.statLabel}>Pendientes</Text>
          </View>
          <View style={[styles.statBox, { borderLeftColor: COLORS.success }]}>
            <Text style={styles.statNumber}>{completedCount}</Text>
            <Text style={styles.statLabel}>Completadas</Text>
          </View>
          <View style={[styles.statBox, { borderLeftColor: COLORS.primary }]}>
            <Text style={styles.statNumber}>{tasks.length}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
        </View>
      )}

      {/* Lista de tareas o estado vacío */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onPress={() => handlePress(item)}
            onDelete={handleDelete}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            emoji="✅"
            title="No tienes tareas aún"
            subtitle={'Presiona el botón "+" para agregar\ntu primera tarea'}
          />
        }
        contentContainerStyle={tasks.length === 0 ? styles.emptyList : styles.list}
        showsVerticalScrollIndicator={false}
      />

      {/* Botón flotante para agregar tarea */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate(ROUTES.ADD_TASK)}
        activeOpacity={0.85}
      >
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 4,
    gap: 8,
  },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.textLight,
    marginTop: 2,
  },
  list: {
    paddingTop: 8,
    paddingBottom: 100,
  },
  emptyList: {
    flexGrow: 1,
  },
  fab: {
    position: 'absolute',
    bottom: 28,
    right: 24,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  fabText: {
    color: COLORS.white,
    fontSize: 28,
    lineHeight: 32,
    fontWeight: '400',
  },
});
