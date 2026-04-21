/**
 * Colores principales de la aplicación.
 * Centralizar los colores permite mantener consistencia visual
 * y facilita cambios de tema en el futuro.
 */
export const COLORS = {
  primary: '#4F46E5',       // Índigo principal
  primaryDark: '#3730A3',   // Índigo oscuro (header)
  secondary: '#7C3AED',     // Violeta secundario
  success: '#10B981',       // Verde para "Completada"
  warning: '#F59E0B',       // Amarillo para "Pendiente"
  danger: '#EF4444',        // Rojo para eliminar
  background: '#F5F5F5',    // Fondo general
  white: '#FFFFFF',
  text: '#1F2937',          // Texto principal
  textLight: '#6B7280',     // Texto secundario
  border: '#E5E7EB',        // Bordes de inputs/cards
  cardBg: '#FFFFFF',        // Fondo de tarjetas
};

/**
 * Posibles estados de una tarea.
 * Usar constantes evita errores de tipeo con strings sueltos.
 */
export const STATUS = {
  PENDING: 'Pendiente',
  COMPLETED: 'Completada',
};

/**
 * Clave usada para guardar y leer las tareas en AsyncStorage.
 */
export const STORAGE_KEY = '@todo_app_tasks';

/**
 * Nombres de las rutas de navegación.
 * Centralizar los nombres evita errores al navegar entre pantallas.
 */
export const ROUTES = {
  HOME: 'Home',
  DETAIL: 'Detail',
  ADD_TASK: 'AddTask',
};
