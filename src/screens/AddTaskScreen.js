import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import { loadTasks, saveTasks } from '../storage/taskStorage';
import { COLORS, STATUS } from '../constants';

/**
 * Pantalla para agregar una nueva tarea.
 *
 * Responsabilidades:
 * - Capturar título y descripción de la tarea
 * - Permitir seleccionar el estado inicial (Pendiente / Completada)
 * - Validar que el título no esté vacío
 * - Guardar la tarea en AsyncStorage y regresar al listado
 */
export default function AddTaskScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedStatus, setSelectedStatus] = useState(STATUS.PENDING);
  const [titleError, setTitleError] = useState('');
  const [loading, setLoading] = useState(false);

  /**
   * Valida los campos y guarda la nueva tarea.
   * Genera un ID único usando Date.now() para simplificar sin librerías extra.
   */
  const handleSave = async () => {
    // Validación básica: título obligatorio
    if (!title.trim()) {
      setTitleError('El título es obligatorio');
      return;
    }

    setLoading(true);

    // Construir objeto de tarea con campos requeridos por el examen
    const newTask = {
      id: Date.now().toString(),   // ID único basado en timestamp
      title: title.trim(),
      description: description.trim(),
      status: selectedStatus,
      createdAt: new Date().toISOString(),
    };

    // Cargar lista existente, agregar la nueva tarea y guardar
    const existing = await loadTasks();
    const updated = [newTask, ...existing]; // Más reciente primero
    await saveTasks(updated);

    setLoading(false);
    navigation.goBack(); // Regresa al listado principal
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.sectionTitle}>Información de la tarea</Text>

        {/* Campo: Título */}
        <AppInput
          label="Título *"
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            if (text.trim()) setTitleError(''); // Limpiar error al escribir
          }}
          placeholder="Ej: Comprar víveres"
          error={titleError}
          maxLength={100}
        />

        {/* Campo: Descripción (opcional) */}
        <AppInput
          label="Descripción (opcional)"
          value={description}
          onChangeText={setDescription}
          placeholder="Agrega más detalles sobre la tarea..."
          multiline
          numberOfLines={4}
          maxLength={300}
        />

        {/* Selector de estado inicial */}
        <Text style={styles.label}>Estado inicial</Text>
        <View style={styles.statusSelector}>
          {Object.values(STATUS).map((s) => (
            <TouchableOpacity
              key={s}
              style={[
                styles.statusOption,
                selectedStatus === s && styles.statusOptionActive,
                {
                  borderColor:
                    s === STATUS.COMPLETED ? COLORS.success : COLORS.warning,
                },
                selectedStatus === s && {
                  backgroundColor:
                    s === STATUS.COMPLETED ? COLORS.success : COLORS.warning,
                },
              ]}
              onPress={() => setSelectedStatus(s)}
            >
              <Text
                style={[
                  styles.statusText,
                  selectedStatus === s && styles.statusTextActive,
                ]}
              >
                {s === STATUS.PENDING ? '🕐 ' : '✅ '}{s}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Botones de acción */}
        <AppButton
          title="Guardar tarea"
          onPress={handleSave}
          loading={loading}
          style={styles.saveButton}
        />

        <AppButton
          title="Cancelar"
          onPress={() => navigation.goBack()}
          variant="outline"
        />
      </ScrollView>
    </KeyboardAvoidingView>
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 10,
  },
  statusSelector: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 28,
  },
  statusOption: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
  },
  statusOptionActive: {
    elevation: 2,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },
  statusTextActive: {
    color: COLORS.white,
  },
  saveButton: {
    marginTop: 8,
  },
});