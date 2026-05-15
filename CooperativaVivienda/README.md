# 🏘️ Cooperativa Vivienda App

Aplicación móvil para gestionar información de cooperativas de vivienda, incluyendo miembros, unidades, cuotas y proyectos.

## ✨ Características

- **👥 Gestión de Miembros**: Visualiza información de todos los miembros de la cooperativa
- **🏠 Gestión de Unidades**: Consulta el estado de todas las unidades/apartamentos
- **💰 Control de Cuotas**: Seguimiento de contribuciones mensuales de los miembros
- **🔨 Proyectos**: Visualización de proyectos de mejora y su progreso

## 🚀 Instalación y Uso

### Requisitos
- Node.js instalado
- npm o yarn
- Android Studio (para emulador) o Expo Go en tu celular

### Pasos de instalación

1. **Abre una terminal en la carpeta del proyecto**

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Inicia la aplicación:**
   ```bash
   npm start
   ```

### Opciones de ejecución

#### ✅ Opción 1: Expo Go (Recomendado - Más fácil)
```bash
npm start
```
- Presiona `a` para Android
- O escanea el QR con Expo Go (disponible en Play Store y App Store)

#### ✅ Opción 2: Emulador de Android Studio
1. Abre Android Studio
2. Abre el emulador (Tools → Device Manager)
3. En la terminal ejecuta:
   ```bash
   npm run android
   ```

#### ✅ Opción 3: iOS (Solo en Mac)
```bash
npm run ios
```

## 📱 Pantallas de la Aplicación

### Pestaña de Miembros
Muestra una lista de todos los miembros registrados con su:
- Nombre y estado (Activo/Inactivo/Suspendido)
- Email y teléfono
- Fecha de ingreso

### Pestaña de Unidades
Visualiza todas las unidades/apartamentos con:
- Número de unidad y piso
- Área en metros cuadrados
- Estado (Ocupado/Disponible/Mantenimiento)
- Propietario actual

### Pestaña de Cuotas
Historial de contribuciones mensuales mostrando:
- Mes de la cuota
- Monto a pagar
- Estado de pago (Pagado/Pendiente/Vencido)
- Fecha de vencimiento

### Pestaña de Proyectos
Seguimiento de proyectos de mejora incluyendo:
- Nombre y descripción del proyecto
- Presupuesto
- Porcentaje de avance
- Fechas de inicio y fin
- Estado del proyecto

## 🔧 Personalización

### Agregar nuevos miembros
Edita el archivo `src/data/mockData.ts` en el array `MEMBERS`

### Agregar nuevas unidades
Edita el archivo `src/data/mockData.ts` en el array `UNITS`

### Agregar nuevas contribuciones
Edita el archivo `src/data/mockData.ts` en el array `CONTRIBUTIONS`

### Agregar nuevos proyectos
Edita el archivo `src/data/mockData.ts` en el array `PROJECTS`

## 🎨 Colores y Estilos

Los colores de la aplicación están definidos en `src/theme/index.ts`:
- **Verde oscuro primario**: `#1e5a3f`
- **Verde secundario**: `#2d7a50`
- **Éxito**: `#34C759`
- **Peligro/Error**: `#FF3B30`
- **Advertencia**: `#FF9500`

## 📋 Estructura del Proyecto

```
CooperativaVivienda/
├── src/
│   ├── types/          # Definición de tipos TypeScript
│   ├── data/           # Datos mock de la aplicación
│   ├── screens/        # Pantallas principales
│   ├── components/     # Componentes reutilizables
│   └── theme/          # Colores y estilos globales
├── App.tsx             # Componente principal
├── app.json            # Configuración de Expo
├── package.json        # Dependencias del proyecto
├── tsconfig.json       # Configuración de TypeScript
└── metro.config.js     # Configuración de Metro
```

## ⚠️ Solución de Problemas

### Error: "ENOENT: no such file or directory"
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
npm start
```

### La aplicación no se carga
1. Asegúrate de tener Node.js actualizado
2. Elimina las carpetas `node_modules` y `.expo`
3. Reinstala las dependencias con `npm install`

## 📞 Soporte

Para reportar problemas o sugerencias, revisa los logs de la consola cuando ejecutes `npm start`.

---

**Desarrollado con ❤️ para cooperativas de vivienda**
