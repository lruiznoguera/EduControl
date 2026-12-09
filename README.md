# EduControl

Aplicación móvil para organizar actividades académicas: talleres, exámenes y proyectos por asignatura. Permite registrarlas, marcarlas como completadas y ver el avance del semestre. Los datos se guardan en el dispositivo, sin servidor.

Desarrollada con **Ionic 9**, **Angular 22** y **Capacitor 8** como proyecto final de la asignatura Desarrollo de Aplicaciones Móviles (Ingeniería de Sistemas, Politécnico Costa Atlántica).

## Capturas

| Inicio | Registro | Mis actividades | Información académica |
|:---:|:---:|:---:|:---:|
| <img src="docs/capturas/inicio.png" width="200" alt="Pantalla de inicio con indicadores y progreso"> | <img src="docs/capturas/registro.png" width="200" alt="Formulario para registrar una actividad"> | <img src="docs/capturas/consulta.png" width="200" alt="Lista de actividades con búsqueda y filtros"> | <img src="docs/capturas/informacion.png" width="200" alt="Asignaturas en acordeón con resumen de actividades"> |

## Funcionalidades

- **Inicio:** saludo según la hora del día, indicadores de actividades totales, pendientes y completadas, barra de progreso del semestre y accesos rápidos.
- **Registro y edición:** formulario reactivo con validación de campos obligatorios, selección de asignatura y tipo, marca de prioridad y recursos necesarios. La misma pantalla sirve para editar (`/registro/:id`).
- **Mis actividades:** búsqueda por nombre, filtro por estado (todas, pendientes, completadas) y acciones al deslizar cada elemento: completar, editar o eliminar, con confirmación antes de borrar. Incluye vista de detalle en una ventana modal y *skeleton* mientras carga.
- **Información académica:** acordeón por asignatura con docente, descripción y conteo de actividades pendientes y completadas.
- **Menú lateral** para moverse entre las secciones.

## Tecnologías

| Área | Herramientas |
|---|---|
| Interfaz | Ionic 9 (componentes standalone), Ionicons |
| Framework | Angular 22: componentes standalone, *signals*, control de flujo `@if` / `@for`, carga diferida de rutas |
| Formularios | Angular Reactive Forms con validadores |
| Datos | LocalStorage, a través de un servicio con modelo tipado (`Actividad`) |
| Nativo | Capacitor 8, para empaquetar la app para Android |
| Calidad | TypeScript, ESLint, Prettier |

## Estructura

```
src/app/
├── home/           Inicio con indicadores y progreso
├── registro/       Formulario para crear y editar actividades
├── consulta/       Lista con búsqueda, filtros, acciones y detalle
├── informacion/    Asignaturas en acordeón
├── models/         Interfaz Actividad
├── services/       ActividadesService: lectura y escritura en LocalStorage
└── app.routes.ts   Rutas con carga diferida
```

`ActividadesService` concentra el acceso a los datos: lee el arreglo guardado, lo modifica (agregar, actualizar, completar, eliminar) y lo vuelve a guardar. Las páginas no tocan LocalStorage directamente.

## Cómo ejecutarla

Requisitos: Node.js 20 o superior.

```bash
git clone https://github.com/lruiznoguera/EduControl.git
cd EduControl
npm install
npm start
```

La app queda en `http://localhost:4200`. Para verla como en un teléfono, abre las herramientas de desarrollador del navegador y activa la vista móvil.

Para generar el proyecto de Android con Capacitor:

```bash
npm install @capacitor/android
npm run build
npx cap add android
npx cap open android
```

## Autor

**Luis Johann Ruiz Noguera**: estudiante de Ingeniería de Sistemas y Tecnólogo en Desarrollo de Software.
[LinkedIn](https://www.linkedin.com/in/luis-johann-ruiz-noguera-52585740) · [GitHub](https://github.com/lruiznoguera)
