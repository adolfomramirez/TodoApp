import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { COLORS } from '../constants';

/**
 * Componente reutilizable: Campo de texto.
 *
 * Envuelve el TextInput nativo con etiqueta y manejo de errores.
 *
 * Props:
 * - label (string): Etiqueta visible sobre el input
 * - value (string): Valor actual del campo
 * - onChangeText (function): Callback al cambiar el texto
 * - placeholder (string): Texto de ayuda cuando está vacío
 * - error (string): Mensaje de error (rojo), vacío si no hay error
 * - multiline (bool): Activa modo multi-línea
 * - numberOfLines (number): Líneas visibles en modo multiline
 * - ...rest: Cualquier prop adicional de TextInput
 */
export default function AppInput({
  label,
  value,
  onChangeText,
  placeholder = '',
  error = '',
  multiline = false,
  numberOfLines = 1,
  ...rest
}) {
  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <TextInput
        style={[
          styles.input,
          multiline && styles.multiline,
          error ? styles.inputError : null,
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textLight}
        multiline={multiline}
        numberOfLines={multiline ? numberOfLines : 1}
        textAlignVertical={multiline ? 'top' : 'center'}
        {...rest}
      />

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 6,
  },
  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: COLORS.text,
  },
  multiline: {
    height: 110,
    paddingTop: 12,
  },
  inputError: {
    borderColor: COLORS.danger,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 12,
    marginTop: 4,
    marginLeft: 2,
  },
});
