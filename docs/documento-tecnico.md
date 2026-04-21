# 🛠️ Documento Técnico — TodoApp

**Curso:** Desarrollo Multiplataforma  
**Semestre:** 9.º  
**Tecnología:** React Native con Expo  
**Versión:** 1.0.0

---

## 1. Descripción general del proyecto

TodoApp es una aplicación móvil de lista de tareas desarrollada con React Native y Expo. Su propósito es permitir al usuario registrar, consultar, actualizar y eliminar tareas pendientes, con persistencia local mediante AsyncStorage.

El proyecto sigue una arquitectura de capas sencilla:

- **Capa de presentación:** pantallas (`screens/`) y componentes reutilizables (`components/`)
- **Capa de navegación:** configuración del Stack Navigator (`navigation/`)
- **Capa de persistencia:** funciones auxiliares para AsyncStorage (`storage/`)
- **Capa de constantes:** valores compartidos como colores, rutas y estados (`constants/`)

---

## 2. Estructura de archivos

```
TodoApp/
├── App.js                        # Punto de entrada, monta SafeAreaProvider y Navigator
├── app.json                      # Configuración de Expo (nombre, íconos, versión)
├── package.json                  # Dependencias del proyecto
├── babel.config.js               # Configuración de Babel para Expo
├── docs/
│   ├── manual-usuario.md
│   └── documento-tecnico.md
└── src/
    ├── constants/index.js        # COLORS, STATUS, STORAGE_KEY, ROUTES
    ├── storage/taskStorage.js    # loadTasks, saveTasks, clearTasks
    ├── navigation/AppNavigator.js# Stack Navigator con 3 pantallas
    ├── components/
    │   ├── AppButton.js          # Botón reutilizable con variantes
    │   ├── AppInput.js           # Input reutilizable con etiqueta y error
    │   ├── TaskCard.js           # Tarjeta de tarea para el listado
    │   └── EmptyState.js         # Vista vacía cuando no hay tareas
    └── screens/
        ├── HomeScreen.js         # Listado principal de tareas
        ├── AddTaskScreen.js      # Formulario para crear tarea
        └── DetailScreen.js       # Detalle y cambio de estado
```

---

## 3. Pantallas

### HomeScreen.js

Pantalla inicial de la aplicación.

- Usa `useFocusEffect` + `useCallback` para recargar la lista cada vez que la pantalla recupera el foco. Esto garantiza que los cambios hechos en otras pantallas (agregar, cambiar estado) se reflejen al regresar.
- Usa `useState` para almacenar el arreglo de tareas en memoria.
- Calcula contadores de tareas pendientes, completadas y totales directamente en el render mediante `.filter()`.
- Renderiza la lista con `FlatList`, que es eficiente para listas largas por su virtualización.
- El botón flotante (FAB) navega a `AddTaskScreen`.
- Al eliminar, muestra un `Alert` de confirmación antes de modificar el estado y AsyncStorage.

### AddTaskScreen.js

Formulario para registrar una nueva tarea.

- Maneja tres variables de estado: `title`, `description`, `selectedStatus`.
- Valida que el título no esté vacío antes de guardar.
- Genera el ID de la tarea con `Date.now().toString()`, lo cual garantiza unicidad en el contexto de uso individual.
- Llama a `loadTasks()` para obtener la lista existente, prepende la nueva tarea y llama a `saveTasks()`.
- Usa `KeyboardAvoidingView` para que el teclado no tape los campos en iOS.
- Usa el componente `AppInput` para los campos de texto y `AppButton` para las acciones.

### DetailScreen.js

Muestra el detalle de una tarea y permite cambiar su estado.

- Recibe la tarea seleccionada a través de `route.params.task`.
- Mantiene una copia local en `useState` para poder reflejar el cambio de estado sin navegar.
- `useEffect` actualiza dinámicamente el título del encabezado del Stack con el nombre de la tarea.
- Al cambiar el estado: carga todas las tareas, reemplaza la tarea modificada con `.map()` y guarda el arreglo actualizado.

---

## 4. Componentes reutilizables

### AppButton.js

Botón personalizable que acepta cuatro variantes visuales:

| Variante | Color | Uso típico |
|---|---|---|
| `primary` (default) | Índigo | Acciones principales |
| `danger` | Rojo | Eliminar, cancelar permanente |
| `success` | Verde | Confirmar, completar |
| `outline` | Borde índigo | Acciones secundarias |

Props: `title`, `onPress`, `variant`, `disabled`, `loading`, `style`.  
Cuando `loading` es `true`, muestra un `ActivityIndicator` en lugar del texto.

### AppInput.js

Campo de texto con etiqueta superior y mensaje de error inferior.

Props: `label`, `value`, `onChangeText`, `placeholder`, `error`, `multiline`, `numberOfLines`.  
Cambia el borde a rojo cuando recibe un `error` no vacío.  
Soporta modo multilínea con altura fija para descripciones.

### TaskCard.js

Tarjeta de tarea para el listado.

Props: `task`, `onPress`, `onDelete`.  
Aplica estilos distintos según el estado: franja lateral y badge de color amarillo (pendiente) o verde (completada). El título aparece tachado si la tarea está completada.

### EmptyState.js

Componente de estado vacío.

Props: `emoji`, `title`, `subtitle`.  
Se muestra centrado en la pantalla cuando `FlatList` no tiene datos.

---

## 5. Persistencia local

Se utiliza `@react-native-async-storage/async-storage` para guardar las tareas en el dispositivo.

El módulo `src/storage/taskStorage.js` expone tres funciones:

```js
// Carga las tareas guardadas (retorna [] si no hay nada)
const tasks = await loadTasks();

// Guarda el arreglo completo (sobreescribe el valor anterior)
await saveTasks(tasks);

// Elimina todos los datos (útil para resetear)
await clearTasks();
```

Los datos se serializan con `JSON.stringify()` y se deserializan con `JSON.parse()`. La clave de almacenamiento es `@todo_app_tasks`, definida en `constants/index.js`.

**Estrategia de escritura:** siempre se guarda el arreglo completo. Esto simplifica la lógica (no hay operaciones parciales) y funciona bien para colecciones pequeñas como una lista de tareas personales.

---

## 6. Flujo de navegación

```
[App.js]
    └── AppNavigator (Stack.Navigator)
            ├── HomeScreen       ←── pantalla inicial
            │       ↓ navigate(ROUTES.ADD_TASK)
            ├── AddTaskScreen    ←── goBack() al guardar o cancelar
            │
            └── HomeScreen
                    ↓ navigate(ROUTES.DETAIL, { task })
                    DetailScreen  ←── goBack() al regresar
```

La navegación usa nombres de ruta centralizados en `constants/index.js` (`ROUTES.HOME`, `ROUTES.DETAIL`, `ROUTES.ADD_TASK`) para evitar errores por strings duplicados.

`useFocusEffect` en `HomeScreen` garantiza que al regresar desde cualquier pantalla, la lista se recargue desde AsyncStorage con los datos más recientes.

---

## 7. Hooks de React utilizados

| Hook | Archivo | Propósito |
|---|---|---|
| `useState` | HomeScreen, AddTaskScreen, DetailScreen | Manejar estado local de la UI |
| `useEffect` | DetailScreen | Actualizar el título del header cuando cambia la tarea |
| `useCallback` | HomeScreen | Memoizar la función de carga para `useFocusEffect` |
| `useFocusEffect` | HomeScreen | Re-ejecutar la carga de datos al volver a la pantalla |

---

## 8. Estructura del objeto Tarea

```js
{
  id: "1713456789123",            // string, generado con Date.now()
  title: "Comprar víveres",       // string, obligatorio, máx 100 chars
  description: "Leche y pan",     // string, opcional, máx 300 chars
  status: "Pendiente",            // "Pendiente" | "Completada"
  createdAt: "2025-04-18T14:30:00.000Z" // ISO 8601
}
```

---

## 9. Dependencias principales

| Paquete | Versión | Función |
|---|---|---|
| `expo` | ~50 | Entorno de desarrollo y build |
| `react-native` | 0.73.4 | Framework UI |
| `@react-navigation/native` | ^6 | Infraestructura de navegación |
| `@react-navigation/stack` | ^6 | Navegación tipo pila (Stack) |
| `@react-native-async-storage/async-storage` | 1.21.0 | Persistencia clave-valor local |
| `react-native-safe-area-context` | 4.8.2 | Respeto a notch/barras del sistema |
| `react-native-screens` | ~3.29 | Optimización de pantallas nativas |
| `react-native-gesture-handler` | ~2.14 | Gestos requeridos por React Navigation |
