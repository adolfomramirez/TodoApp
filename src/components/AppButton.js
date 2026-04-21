import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS } from '../constants';

/**
 * Componente reutilizable: Botón de la aplicación.
 *
 * Props:
 * - title (string): Texto del botón
 * - onPress (function): Función al presionar
 * - variant (string): 'primary' | 'danger' | 'success' | 'outline'
 * - disabled (bool): Deshabilita el botón
 * - loading (bool): Muestra spinner en lugar del texto
 * - style (object): Estilos adicionales para el contenedor
 */
export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
}) {
  // Selecciona los colores según la variante indicada
  const getVariantStyle = () => {
    switch (variant) {
      case 'danger':
        return { backgroundColor: COLORS.danger };
      case 'success':
        return { backgroundColor: COLORS.success };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          borderWidth: 2,
          borderColor: COLORS.primary,
        };
      default:
        return { backgroundColor: COLORS.primary };
    }
  };

  const getTextColor = () => {
    return variant === 'outline' ? COLORS.primary : COLORS.white;
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        getVariantStyle(),
        disabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={COLORS.white} size="small" />
      ) : (
        <Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 13,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  text: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  disabled: {
    opacity: 0.5,
  },
});
