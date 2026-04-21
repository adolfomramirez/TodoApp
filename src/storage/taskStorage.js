import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEY } from '../constants';

/**
 * Carga todas las tareas guardadas en AsyncStorage.
 * Si no hay datos guardados, retorna un arreglo vacío.
 * @returns {Promise<Array>} Lista de tareas
 */
export const loadTasks = async () => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json != null ? JSON.parse(json) : [];
  } catch (error) {
    console.error('Error al cargar tareas:', error);
    return [];
  }
};

/**
 * Guarda el arreglo completo de tareas en AsyncStorage.
 * Sobreescribe el valor anterior con el nuevo estado.
 * @param {Array} tasks - Lista actualizada de tareas
 */
export const saveTasks = async (tasks) => {
  try {
    const json = JSON.stringify(tasks);
    await AsyncStorage.setItem(STORAGE_KEY, json);
  } catch (error) {
    console.error('Error al guardar tareas:', error);
  }
};

/**
 * Elimina por completo el registro de tareas de AsyncStorage.
 * Útil para desarrollo o para un botón de "limpiar todo".
 */
export const clearTasks = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error al limpiar tareas:', error);
  }
};
