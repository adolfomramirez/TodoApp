import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';

import AppButton from '../components/AppButton';
import { loadTasks, saveTasks } from '../storage/taskStorage';
import { COLORS, STATUS } from '../constants';

/**
 * Pantalla de detalle de tarea.
 *
 * Responsabilidades:
 * - Mostrar título, descripción, estado y fecha de creación de la tarea
 * - Permitir cambiar el estado entre Pendiente y Completada
 * - Guardar el cambio en AsyncStorage
 * - Regresar al listado al finalizar
 */
export default function DetailScreen({ route, navigation }) {
  // La tarea llega como parámetro de navegación desde HomeScreen
  const { task: initialTask } = route.params;
  const [task, setTask] = useState(initialTask);
  const [saving, setSaving] = useState(false);

  /**
   * Actualiza el encabezado del Stack con el título de la tarea.
   * Se ejecuta cada vez que cambia el objeto task.
   */
  useEffect(() => {
    navigation.setOptions({
      title: task.title.length > 20
        ? task.title.substring(0, 20) + '…'
        : task.title,
    });
  }, [task.title]);

  /**
   * Alterna el estado de la tarea entre Pendiente y Completada,
   * actualiza AsyncStorage y el estado local.
   */
  const handleToggleStatus = async () => {
    setSaving(true);
    const newStatus =
      task.status === STATUS.PENDING ? STATUS.COMPLETED : STATUS.PENDING;

    const updatedTask = { ...task, status: newStatus };

    // Actualizar el arreglo completo en AsyncStorage
    const all = await loadTasks();
    const updated = all.map((t) => (t.id === task.id ? updatedTask : t));
    await saveTasks(updated);

    setTask(updatedTask);
    setSaving(false);
  };

  /**
   * Formatea la fecha ISO a un string legible.
   */
  const formatDate = (isoString) => {
    if (!isoString) return 'Sin fecha';
    const date = new Date(isoString);
    return date.toLocaleDateString('es-GT', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const isCompleted = task.status === STATUS.COMPLETED;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {/* Badge grande de estado */}
      <View
        style={[
          styles.statusBadge,
          { backgroundColor: isCompleted ? COLORS.success : COLORS.warning },
        ]}
      >
        <Text style={styles.statusEmoji}>{isCompleted ? '✅' : '🕐'}</Text>
        <Text style={styles.statusText}>{task.status}</Text>
      </View>

      {/* Tarjeta de información */}
      <View style={styles.card}>
        <Text style={styles.sectionLabel}>TÍTULO</Text>
        <Text style={styles.titleText}>{task.title}</Text>

        {task.description ? (
          <>
            <View style={styles.divider} />
            <Text style={styles.sectionLabel}>DESCRIPCIÓN</Text>
            <Text style={styles.descriptionText}>{task.description}</Text>
          </>
        ) : null}

        <View style={styles.divider} />
        <Text style={styles.sectionLabel}>CREADA EL</Text>
        <Text style={styles.metaText}>{formatDate(task.createdAt)}</Text>
      </View>

      {/* Acción: cambiar estado */}
      <AppButton
        title={
          isCompleted
            ? '↩ Marcar como Pendiente'
            : '✅ Marcar como Completada'
        }
        onPress={handleToggleStatus}
        variant={isCompleted ? 'outline' : 'success'}
        loading={saving}
        style={styles.actionButton}
      />

      {/* Regresar al listado */}
      <AppButton
        title="← Volver al listado"
        onPress={() => navigation.goBack()}
        variant="outline"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    marginBottom: 20,
    gap: 8,
  },
  statusEmoji: {
    fontSize: 22,
  },
  statusText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 20,
    marginBottom: 24,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.09,
    shadowRadius: 5,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textLight,
    letterSpacing: 1,
    marginBottom: 6,
  },
  titleText: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    lineHeight: 28,
  },
  descriptionText: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 22,
  },
  metaText: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14,
  },
  actionButton: {
    marginBottom: 4,
  },
});
