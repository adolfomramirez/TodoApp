# 📋 TodoApp — React Native + Expo

Aplicación móvil de lista de tareas (TODO List) desarrollada con React Native y Expo para el curso de Desarrollo Multiplataforma, 9.º semestre de Ingeniería en Sistemas.

---

## 🚀 Cómo ejecutar el proyecto

### Requisitos previos

- Node.js 18 o superior
- npm o yarn
- Expo CLI instalado globalmente o usando `npx`
- Dispositivo físico con la app **Expo Go** o emulador Android/iOS

### Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/<tu-usuario>/todo-app.git
cd todo-app

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npx expo start
```

Luego escanear el código QR con la app **Expo Go** en tu dispositivo, o presionar `a` para Android / `i` para iOS en el emulador.

---

## 📁 Estructura del proyecto

```
TodoApp/
├── App.js                      # Punto de entrada
├── app.json                    # Configuración Expo
├── package.json
├── docs/
│   ├── manual-usuario.md
│   └── documento-tecnico.md
└── src/
    ├── constants/
    │   └── index.js            # Colores, rutas, estados
    ├── storage/
    │   └── taskStorage.js      # AsyncStorage helpers
    ├── navigation/
    │   └── AppNavigator.js     # Stack Navigator
    ├── components/
    │   ├── AppButton.js        # Botón reutilizable
    │   ├── AppInput.js         # Input reutilizable
    │   ├── TaskCard.js         # Tarjeta de tarea
    │   └── EmptyState.js       # Estado vacío
    └── screens/
        ├── HomeScreen.js       # Listado de tareas
        ├── AddTaskScreen.js    # Agregar tarea
        └── DetailScreen.js     # Detalle de tarea
```

---

## 🛠️ Tecnologías usadas

| Tecnología | Versión | Uso |
|---|---|---|
| React Native | 0.73.4 | Framework móvil |
| Expo | ~50 | Entorno de desarrollo |
| React Navigation (Stack) | ^6 | Navegación entre pantallas |
| AsyncStorage | 1.21.0 | Persistencia local |

---

## 📄 Documentación

- [Manual de usuario](./docs/manual-usuario.md)
- [Documento técnico](./docs/documento-tecnico.md)
