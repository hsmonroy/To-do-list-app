# Todo List App (Ionic + Angular + Cordova)

Aplicacion To-do list con:

- CRUD de tareas (agregar, completar, eliminar)
- CRUD de categorias (crear, editar, eliminar)
- Asignacion de categoria por tarea
- Filtro por categoria
- Persistencia local con `localStorage`
- Feature flag con Firebase Remote Config para habilitar/deshabilitar el acceso a categorias

## Requisitos

- Node.js 20+
- npm 10+
- Ionic CLI: `npm i -g @ionic/cli`
- Cordova CLI: `npm i -g cordova`

### Android

- Android Studio
- Android SDK + Build Tools
- Java 17+
- Variable `ANDROID_HOME` configurada

### iOS (solo macOS)

- Xcode
- CocoaPods
- Command Line Tools de Xcode

## Instalacion

```bash
npm install
```

## Ejecutar en navegador

```bash
npm start
```

## Compilar con Cordova

Primero genera la version web y sincroniza plataformas:

```bash
npm run web:build
npm run cordova:prepare:android
```

Para iOS:

```bash
npm run web:build
npm run cordova:prepare:ios
```

### Android

Compilar APK/AAB:

```bash
npm run android:build
```

Ejecutar en emulador/dispositivo conectado:

```bash
npm run android:run
```

### iOS (macOS)

Compilar:

```bash
npm run ios:build
```

Ejecutar en simulador/dispositivo:

```bash
npm run ios:run
```

## Feature flag con Firebase Remote Config

Parametro remoto usado:

- `enable_category_creation`

Comportamiento:

- `true`: se muestra el acceso a categorias y la ruta `/categories` esta habilitada.
- `false`: se oculta el acceso y la ruta `/categories` se bloquea redirigiendo a `/tasks`.
- `fail-open`: si Remote Config falla (red/timeout), el valor por defecto local es `true`.

### Cambiar el flag en Firebase Console

1. Abre `https://console.firebase.google.com/project/todo-list-app-5d982/config`
2. Edita el parametro `enable_category_creation`
3. Publica cambios
4. Reinicia la app para forzar nueva lectura o espera el intervalo minimo de fetch

## Estructura principal

- `src/app/home/` vista principal de tareas
- `src/app/categories/` gestion de categorias
- `src/app/core/services/local-store.service.ts` persistencia local
- `src/app/core/services/tasks.service.ts` reglas de negocio para tareas
- `src/app/core/services/categories.service.ts` reglas de negocio para categorias
- `src/app/core/services/feature-flags.service.ts` integracion con Remote Config
- `src/app/core/guards/category-enabled.guard.ts` bloqueo de ruta por feature flag

## Optimizaciones incluidas

- Lazy loading de rutas (`tasks`, `categories`)
- `ChangeDetectionStrategy.OnPush` en paginas principales
- `trackBy` en listas de tareas y categorias
- Filtrado reactivo memoizado con `shareReplay`
- Actualizaciones de estado inmutables para reducir re-render y uso de memoria
