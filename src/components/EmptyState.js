import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants';

/**
 * Componente reutilizable: Estado vacío.
 *
 * Se muestra cuando no hay tareas en el listado.
 * Acepta un emoji, un título y un subtítulo personalizables.
 *
 * Props:
 * - emoji (string): Ícono grande decorativo
 * - title (string): Mensaje principal
 * - subtitle (string): Mensaje secundario / instrucción
 */
export default function EmptyState({
  emoji = '📭',
  title = 'Nada por aquí',
  subtitle = '',
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    paddingBottom: 60,
  },
  emoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textLight,
    textAlign: 'center',
    lineHeight: 20,
  },
});
