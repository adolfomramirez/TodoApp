import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, STATUS } from '../constants';

/**
 * Componente reutilizable: Tarjeta de tarea.
 *
 * Muestra el título y estado de una tarea en el listado principal.
 * Soporta acción de tap para ir al detalle y botón de eliminar.
 *
 * Props:
 * - task (object): { id, title, status } - datos de la tarea
 * - onPress (function): Navega al detalle de la tarea
 * - onDelete (function): Elimina la tarea de la lista
 */
export default function TaskCard({ task, onPress, onDelete }) {
  const isCompleted = task.status === STATUS.COMPLETED;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.75}
    >
      {/* Franja de color lateral según estado */}
      <View
        style={[
          styles.statusBar,
          { backgroundColor: isCompleted ? COLORS.success : COLORS.warning },
        ]}
      />

      {/* Contenido principal de la tarjeta */}
      <View style={styles.content}>
        <Text
          style={[styles.title, isCompleted && styles.titleCompleted]}
          numberOfLines={2}
        >
          {task.title}
        </Text>

        {/* Badge de estado */}
        <View
          style={[
            styles.badge,
            { backgroundColor: isCompleted ? COLORS.success : COLORS.warning },
          ]}
        >
          <Text style={styles.badgeText}>{task.status}</Text>
        </View>
      </View>

      {/* Botón de eliminar */}
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(task.id)}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Text style={styles.deleteIcon}>🗑️</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBg,
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  statusBar: {
    width: 5,
    alignSelf: 'stretch',
  },
  content: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 6,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: COLORS.textLight,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
  },
  deleteButton: {
    padding: 14,
  },
  deleteIcon: {
    fontSize: 18,
  },
});
