# EduControl: resumen de la sesión de desarrollo

- **Proyecto:** Sistema de Gestión de Actividades Académicas (examen final de Desarrollo de Aplicaciones Móviles)
- **Fecha:** 24 de noviembre de 2026
- **Carpeta del proyecto:** `C:/movil/Examen_final`
- **Tecnología:** Ionic Framework **9.0.13** + Angular Standalone (sin Zone.js) + LocalStorage

---

## 1. Qué hicimos, en orden

| # | Paso | Resultado |
|---|---|---|
| 1 | Pasamos el enunciado (3 imágenes) a Markdown | `EduControl_Requisitos.md` con la descripción y los 5 módulos |
| 2 | Tarjeta de bienvenida | `ion-card` con saludo según la hora y mensaje según las pendientes |
| 3 | Error `Cannot find module '@ionic/angular/standalone'` | Resuelto: en Ionic 9 se importa desde `@ionic/angular` |
| 4 | Menú lateral a la derecha | `ion-split-pane` + `ion-menu side="end"` en `app.component` |
| 5 | Maqueta visual de la página principal | Vista previa del diseño con el menú fijo a la derecha |
| 6 | Tarjetas de indicadores, barra de progreso y botón flotante | Página `home` completa, con `signal` y `computed` |
| 7 | Carpetas `models` y `services` | Modelo `Actividad` y `ActividadesService` |
| 8 | Prueba con datos desde la consola | Se aclaró que hay que ejecutar el comando con Enter y recargar con F5 |
| 9 | Fecha en español | `registerLocaleData(localeEs)` + `LOCALE_ID` en `main.ts` |
| 10 | Indicador de carga en el inicio | `LoadingController` (`ion-loading`) |
| 11 | **Módulo 2**: formulario de registro | Página `registro` con formulario reactivo y validaciones |
| 12 | **Módulo 3**: consulta y administración | Página `consulta` con búsqueda, segmento, deslizables, modal y skeleton |
| 13 | Edición de actividades | `registro/:id` reutiliza el mismo formulario |
| 14 | **Módulo 4**: información académica | Página `informacion` con acordeones y conteo por asignatura |
| 15 | **Módulo 5**: navegación e interacción | Rutas completas, accesos rápidos con `ion-ripple-effect`, FAB en Consulta |
| 16 | **Almacenamiento con LocalStorage** | Servicio ordenado con las 4 operaciones del enunciado |
| 17 | Uso de DevTools | Cómo ver y borrar LocalStorage desde el navegador |

---

## 2. Estructura final del proyecto

```
src/
├── main.ts                         ← arranque, rutas, Ionic y el idioma español
└── app/
    ├── app.component.html          ← ion-split-pane + menú lateral + router-outlet
    ├── app.component.ts
    ├── app.component.scss          ← resaltado de la sección activa del menú
    ├── app.routes.ts               ← todas las rutas
    ├── models/
    │   └── actividad.ts            ← interfaz Actividad
    ├── services/
    │   └── actividades.service.ts  ← LocalStorage + asignaturas + operaciones
    ├── home/                       ← Módulo 1 (+ accesos rápidos del Módulo 5)
    ├── registro/                   ← Módulo 2 (registrar y editar)
    ├── consulta/                   ← Módulo 3
    └── informacion/                ← Módulo 4
```

**Rutas (`app.routes.ts`):**

| Ruta | Página | Uso |
|---|---|---|
| `''` | redirige a `home` | Página de entrada |
| `/home` | `HomePage` | Resumen e indicadores |
| `/registro` | `RegistroPage` | Registrar nueva actividad |
| `/registro/:id` | `RegistroPage` | Editar una actividad existente |
| `/consulta` | `ConsultaPage` | Listar y administrar |
| `/informacion` | `InformacionPage` | Información por asignatura |
| `**` | redirige a `home` | Cualquier ruta que no exista |

---

## 3. Problemas que resolvimos y lecciones importantes

### 3.1 Ionic 9 cambió la ruta de importación (el más importante)

- **Error:** `TS2307: Cannot find module '@ionic/angular/standalone'`.
- **Causa:** tu proyecto tiene **Ionic 9.0.13**. Desde Ionic 9, los componentes standalone se importan desde **`@ionic/angular`**, y `@ionic/angular/standalone` ya no existe.
- **Solución:** importar siempre así:

```typescript
import { IonCard, IonButton, ToastController } from '@ionic/angular';
```

- **Cuidado:** casi todos los tutoriales de internet son de Ionic 7 u 8 y usan `/standalone`. En tu proyecto, quita siempre esa parte.
- **Corrección de mi parte:** al principio te dije que "nunca" importaras desde `@ionic/angular`. Eso es válido para Ionic 7 y 8, pero en Ionic 9 es justo al revés.

### 3.2 Ionic 9 trabaja sin Zone.js (zoneless)

Angular ya no detecta automáticamente los cambios en variables normales. Por eso usamos **signals**:

- `signal()` guarda un valor: se lee con `valor()` y se cambia con `valor.set(...)`.
- `computed()` calcula un valor a partir de otros signals y se actualiza solo.

Si una variable cambia y la pantalla no se actualiza, conviértela en `signal`.

### 3.3 `ionViewWillEnter` y no `ngOnInit`

Ionic guarda las páginas en memoria: `ngOnInit` se ejecuta **una sola vez**, mientras que `ionViewWillEnter` se ejecuta **cada vez que entras** a la página. Por eso leemos LocalStorage en `ionViewWillEnter`: así los indicadores se actualizan al volver de Registro o Consulta.

> Excepción: en `RegistroPage` usamos `ngOnInit` para leer el `id` de la ruta, porque cada edición abre una instancia nueva de la página.

### 3.4 Componentes vs. servicios (controllers)

| Tipo | Ejemplos | ¿Va en `imports: [...]`? | Cómo se usa |
|---|---|---|---|
| Componente | `IonCard`, `IonButton`, `IonModal` | **Sí** | Etiqueta en el HTML |
| Servicio / controller | `ToastController`, `AlertController`, `LoadingController`, `NavController` | **No** | `inject(...)` en la clase |

### 3.5 Íconos

Cada ícono hay que registrarlo con `addIcons({ ... })` en el constructor. Si no, no aparece. El nombre en el HTML va en guiones (`save-outline`) y en TypeScript en camelCase (`saveOutline`).

### 3.6 Consola del navegador vs. terminal

- **Terminal (Git Bash):** comandos `ionic`, `npm`, `mkdir`.
- **Consola del navegador (F12 → Console):** código JavaScript como `localStorage.removeItem('actividades')`.
- Fíjate en las mayúsculas: es `localStorage`, con S mayúscula.

### 3.7 Fecha en español

En `main.ts`: `registerLocaleData(localeEs)` + `{ provide: LOCALE_ID, useValue: 'es' }`. Así el pipe `date` muestra "martes, 24 de noviembre de 2026".

---

## 4. Módulo 1: Página principal (`home`)

**Qué hace:** muestra un resumen de las actividades con la bienvenida, tres indicadores, el progreso, accesos rápidos y un botón para registrar.

| Componente | Para qué lo usamos |
|---|---|
| `ion-header` / `ion-toolbar` / `ion-title` | Encabezado con el nombre "EduControl" |
| `ion-menu-button` | Botón de hamburguesa que abre el menú en el celular |
| `ion-card` + `ion-card-header` / `-title` / `-subtitle` / `-content` | Tarjeta de bienvenida y tarjetas de indicadores |
| `ion-icon` | Íconos de las tarjetas |
| `ion-note` | Fecha del día |
| `ion-grid` / `ion-row` / `ion-col` | Las tres tarjetas en fila (pantalla ancha) o apiladas (celular) |
| `ion-progress-bar` | Porcentaje de actividades completadas (recibe un valor de 0 a 1) |
| `ion-fab` / `ion-fab-button` | Botón flotante abajo a la derecha que lleva a `/registro` |
| `LoadingController` (`ion-loading`) | Indicador de carga de 800 ms mientras se leen los datos |
| `ion-ripple-effect` | Efecto de onda en los accesos rápidos (Módulo 5) |

**Lógica clave (`home.page.ts`):**

- `actividades = signal<Actividad[]>([])` guarda las actividades leídas de LocalStorage.
- `total`, `completadas`, `pendientes`, `porcentaje` y `mensaje` son `computed()`: se recalculan solos.
- `ionViewWillEnter()` muestra el loading, espera 800 ms, lee las actividades y cierra el loading (con `try/finally` para que nunca quede bloqueado).
- `obtenerSaludo()` devuelve "Buenos días", "Buenas tardes" o "Buenas noches" según la hora.

**Requisitos cumplidos:** encabezado ✔ · menú lateral ✔ · tarjeta de bienvenida ✔ · tres tarjetas de indicadores ✔ · barra de progreso ✔ · botón flotante abajo a la derecha ✔ · indicador de carga ✔ · cálculo desde LocalStorage y actualización al cambiar el estado ✔

---

## 5. Módulo 2: Registro de actividades (`registro`)

**Qué hace:** un formulario para crear actividades. La misma página sirve para **editar** cuando la ruta trae un `id`.

| Componente | Para qué lo usamos |
|---|---|
| `ion-back-button` | Botón de regreso en el encabezado (`defaultHref="/home"`) |
| `ion-input` | Nombre de la actividad (con `errorText`) |
| `ion-textarea` | Descripción (`autoGrow` crece con el texto) |
| `ion-select` + `ion-select-option` | Asignatura y tipo (Taller, Examen, Proyecto) |
| `ion-toggle` | Actividad prioritaria (sí/no) |
| `ion-checkbox` (dentro de `ion-list` / `ion-item`) | Recursos: internet, computador, biblioteca |
| `ion-button type="submit"` | Guardar actividad |
| `AlertController` (`ion-alert`) | Error de validación que dice qué campos faltan |
| `ToastController` (`ion-toast`) | Confirmación de guardado |
| `NavController` | Volver atrás después de editar |

**Lógica clave (`registro.page.ts`):**

- Formulario reactivo con `FormBuilder`: `nombre`, `asignatura` y `tipo` llevan `Validators.required`.
- `camposFaltantes()` también rechaza nombres que solo tengan espacios.
- Los checkboxes son un sub-grupo `recursos` que, al guardar, se convierte en arreglo: `['internet', 'biblioteca']`.
- **Modo editar:** `ngOnInit` lee el `id` de la ruta, busca la actividad y la carga con `patchValue`. Al guardar llama a `actualizar()` (conservando `id` y `estado`) y vuelve atrás.
- **Modo registrar:** llama a `agregar()` y limpia el formulario con `form.reset()`.
- La asignatura es un `ion-select` (no texto libre) para que los nombres coincidan exactamente con los del Módulo 4.

**Condiciones cumplidas:** 1 validar campos ✔ · 2 id único (`Date.now()`) ✔ · 3 estado Pendiente ✔ · 4 guardar en LocalStorage ✔ · 5 `ion-toast` ✔ · 6 `ion-alert` ✔ · 7 limpiar formulario ✔ · 8 botón de regreso ✔

---

## 6. Módulo 3: Consulta y administración (`consulta`)

**Qué hace:** lista todas las actividades con búsqueda, filtro por estado, opciones deslizables, detalle en una ventana modal y la opción de completar.

| Componente | Para qué lo usamos |
|---|---|
| `ion-searchbar` | Buscar por nombre (`debounce` de 300 ms) |
| `ion-segment` + `ion-segment-button` | Filtro Todas / Pendientes / Completadas |
| `ion-list` / `ion-item` / `ion-label` | Lista con nombre, asignatura, tipo y estado |
| `ion-badge` | Estado con color (amarillo pendiente, verde completada) |
| `ion-item-sliding` | Contenedor deslizable de cada actividad |
| `ion-item-options side="end"` + `ion-item-option` | Deslizar a la **izquierda**: Editar y Eliminar |
| `ion-item-options side="start"` | Deslizar a la **derecha**: Completar (solo si está pendiente) |
| `ion-button` (ícono del ojo) | Ver el detalle |
| `ion-modal` | Ventana con toda la información y el botón "Marcar como completada" |
| `ion-skeleton-text` | Indicador de carga mientras se recuperan los registros |
| `ion-fab` / `ion-fab-button` | Acceso rápido al registro (Módulo 5) |
| `AlertController` | Confirmación antes de eliminar |
| `ToastController` | Aviso al completar, eliminar (y al editar, desde Registro) |

**Lógica clave (`consulta.page.ts`):**

- Signals: `actividades`, `cargando`, `busqueda`, `filtro` y `seleccionada` (la actividad del modal).
- `filtradas = computed(...)` combina la búsqueda por nombre y el filtro del segmento.
- Cada acción cierra primero el elemento deslizado con `sliding.close()`.
- `editar()` navega a `/registro/ID`.
- `eliminar()` pide confirmación con un `ion-alert` y solo borra si el usuario acepta.
- `completar()` actualiza la lista y, si el modal está abierto, también su contenido.

**Operaciones cumplidas:** Consultar ✔ · Buscar ✔ · Modificar ✔ · Completar ✔ · Eliminar con confirmación ✔ · Actualizar interfaz y LocalStorage ✔ · Toast en cada operación ✔

---

## 7. Módulo 4: Información académica (`informacion`)

**Qué hace:** muestra las asignaturas en acordeones, con sus datos y el conteo de actividades.

| Componente | Para qué lo usamos |
|---|---|
| `ion-accordion-group` (`expand="inset"`) | Agrupa los acordeones |
| `ion-accordion` | Uno por asignatura |
| `ion-item slot="header"` | Cabecera del acordeón con el nombre y el total |
| `div slot="content"` + `ion-list` | Contenido que aparece al expandir |
| `ion-badge` | Total, pendientes y completadas |
| `ion-back-button` | Botón de regreso |

**Lógica clave (`informacion.page.ts`):**

- Las asignaturas vienen de `servicio.asignaturas` (nombre, docente y descripción).
- `resumen = computed(...)` une cada asignatura con el conteo de sus actividades filtrando por `a.asignatura === asig.nombre`.
- Se recalcula en `ionViewWillEnter`.

**Requisitos cumplidos:** mínimo tres asignaturas ✔ · acordeones ✔ · nombre, docente y descripción ✔ · cantidad registrada, pendiente y completada desde LocalStorage ✔ · botón de regreso ✔

---

## 8. Módulo 5: Navegación e interacción

| # | Requisito | Dónde quedó |
|---|---|---|
| 1 | Navegar del inicio a Registro, Consulta e Información | Menú lateral + accesos rápidos + FAB |
| 2 | `ion-back-button` | Registro, Consulta e Información |
| 3 | Menú lateral | `app.component.html` |
| 4 | `ion-segment` | Consulta |
| 5 | `ion-ripple-effect` | Accesos rápidos del inicio |
| 6 | `ion-fab` / `ion-fab-button` | Inicio y Consulta |
| 7 | `ion-toast` | Registro y Consulta |

**Componentes de navegación (`app.component`):**

| Componente | Para qué lo usamos |
|---|---|
| `ion-app` | Contenedor raíz de la aplicación |
| `ion-split-pane` (`when="md"`) | Menú fijo a la derecha desde 768 px; en el celular se oculta |
| `ion-menu side="end"` | Menú lateral a la derecha |
| `ion-menu-toggle` | Cierra el menú en el celular al elegir una opción |
| `ion-router-outlet id="main-content"` | Donde Angular Router carga cada página |
| `routerLink` + `routerLinkActive` | Navegación y resaltado de la sección actual |

**Requisitos del ripple:** clase `ion-activatable` en el elemento, `position: relative` y `overflow: hidden` en su estilo, y `<ion-ripple-effect>` dentro.

---

## 9. Almacenamiento con LocalStorage (`actividades.service.ts`)

**Interfaz (`models/actividad.ts`):**

```typescript
export interface Actividad {
  id: number;
  nombre: string;
  descripcion: string;
  asignatura: string;
  tipo: string;
  prioritaria: boolean;
  recursos: string[];
  estado: string; // 'Pendiente' | 'Completada'
}
```

| Operación del enunciado | Método | Cómo lo hace |
|---|---|---|
| Guardar actividades | `guardar()` | `localStorage.setItem('actividades', ...)` |
| Recuperar actividades | `obtener()` | `localStorage.getItem('actividades')` |
| Convertir objetos a JSON | `aJSON()` | `JSON.stringify` |
| Convertir JSON a objetos | `desdeJSON()` | `JSON.parse` con `try/catch` |

**Operaciones sobre el arreglo recuperado:** `agregar()`, `actualizar()`, `completar()` y `eliminar()` siguen el mismo patrón: **recuperar → modificar el arreglo → guardar el arreglo actualizado**, como pide el enunciado.

**Persistencia:** los datos se mantienen al recargar y al cerrar y volver a abrir el **mismo navegador**. En otro navegador o en una ventana de incógnito, la app aparece vacía (es normal).

**Ver los datos:** F12 → Application (en `>>`) → Local Storage → `http://localhost:8100` → clave `actividades`.

---

## 10. Conceptos de Angular que usamos

| Concepto | Ejemplo | Para qué sirve |
|---|---|---|
| Componentes standalone | `imports: [IonCard, ...]` | Cada página declara lo que usa, sin `NgModule` |
| `inject()` | `inject(ActividadesService)` | Obtener servicios sin escribirlos en el constructor |
| `signal()` | `cargando = signal(true)` | Estado reactivo (necesario sin Zone.js) |
| `computed()` | `porcentaje = computed(...)` | Valores derivados que se recalculan solos |
| Control de flujo | `@if`, `@else if`, `@for (...; track ...)` | Mostrar condicionalmente y repetir elementos |
| Formularios reactivos | `FormBuilder`, `Validators` | Formulario con validaciones |
| Rutas con parámetro | `registro/:id` + `ActivatedRoute` | Reutilizar el formulario para editar |
| Pipe `date` | `fechaHoy \| date:'fullDate'` | Fecha formateada en español |

---

## 11. Pendientes y recomendaciones

### Por decidir

- [ ] **`ion-segment` con contenidos distintos.** El segmento de Consulta filtra la misma lista. Si tu docente espera que el segmento cambie entre contenidos realmente diferentes, te propuse agregar uno en Información académica ("Asignaturas" / "Resumen por tipo"). Todavía no lo implementamos.

### Por verificar

- [ ] **Prueba completa de la app.** Después del Módulo 2 no me mostraste la app funcionando. Haz la lista de pruebas de la sección 12 para confirmar que no haya errores de compilación ni de comportamiento.
- [ ] **Datos de prueba viejos.** Los que pegaste en la consola usaban "Móviles" como asignatura y no cuentan en los acordeones. Bórralos y registra actividades nuevas desde el formulario.
- [ ] **Nombres de docentes y asignaturas.** Los del servicio son de ejemplo (Ing. Carlos Pérez, etc.). Cámbialos por los reales si quieres.

### Opcionales (mejoras)

- [ ] Mostrar el `ion-loading` del inicio solo la primera vez (bandera `primeraCarga`).
- [ ] Pasar `mostrarToast()` a un servicio compartido, porque hoy está repetido en Registro y Consulta.
- [ ] Borrar los archivos `.spec.ts` que generó Ionic si no vas a escribir pruebas unitarias.
- [ ] **Guardar tu trabajo en Git**, porque el proyecto está en la rama `master`:

```bash
git add .
git commit -m "EduControl: módulos 1 a 5 y almacenamiento con LocalStorage"
```

---

## 12. Lista de pruebas final

1. **Inicio:** se ve el loading, luego la bienvenida con la fecha en español, los tres indicadores en 0 y la barra en 0 %.
2. **Registro vacío:** al tocar "Guardar actividad" sin datos sale el `ion-alert` con los campos faltantes.
3. **Registro correcto:** sale el toast verde y el formulario se limpia.
4. **Volver al inicio:** Total y Pendientes subieron en 1, y el mensaje de bienvenida cambió.
5. **Consulta:** aparece el skeleton y luego la lista; la búsqueda y el segmento filtran.
6. **Deslizar a la derecha → Completar:** toast y estado en verde; en el inicio sube el porcentaje.
7. **Deslizar a la izquierda → Editar:** el formulario abre con los datos, el título dice "Editar actividad" y, al guardar, vuelve con un toast.
8. **Deslizar a la izquierda → Eliminar:** pide confirmación y, al aceptar, borra y muestra un toast.
9. **Ojo:** el modal muestra toda la información.
10. **Información académica:** cada acordeón muestra docente, descripción y conteos correctos.
11. **Navegación:** menú (resalta la sección actual), botones de regreso, accesos rápidos con onda y los dos FAB.
12. **Celular:** con la ventana angosta (o el modo dispositivo de DevTools), el menú se oculta y se abre con la hamburguesa desde la derecha.
13. **Persistencia:** F5 y cerrar/abrir el navegador; los datos siguen ahí.

---

## 13. Comandos útiles

| Dónde | Comando | Para qué |
|---|---|---|
| Terminal | `ionic serve` | Correr la app en `localhost:8100` |
| Terminal | `ionic generate page nombre` | Crear una página |
| Terminal | `ionic generate service services/nombre` | Crear un servicio |
| Terminal | `npm ls @ionic/angular` | Ver la versión de Ionic |
| Consola del navegador | `localStorage.removeItem('actividades')` | Borrar todas las actividades |
| Consola del navegador | `JSON.parse(localStorage.getItem('actividades'))` | Ver las actividades como objetos |
| Navegador | F12 / Ctrl + Shift + I | Abrir DevTools |
