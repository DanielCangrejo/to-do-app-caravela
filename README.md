# To-Do App

Aplicación web simple de gestión de tareas. Permite crear una tarea, cambiar su estado entre **Completada** e **Incompleta**, y eliminarla. Los datos se guardan en una base de datos local para que persistan entre sesiones.

---

## Descripción

Este proyecto fue desarrollado como parte de una prueba técnica para Caravela Coffee, con el objetivo de construir una aplicación fullstack simple de gestión de tareas.

---

## Tecnologías utilizadas

Frontend - React |
Backend - Node.js + Express 
Base de datos - SQLite (`sqlite3`) 
Control de versiones - Git + GitHub 

---

## Requerimientos

- Node.js v18 o superior
- npm

---

## Cómo correr el proyecto

**1. Backend** (correr primero)

```bash
cd backend
npm install
npm start
```

Queda disponible en `http://localhost:3001`

**2. Frontend**

```bash
cd frontend
npm install
npm start
```

Se despliega en `http://localhost:3000`

---

## API Endpoints

GET /tasks: permite listar las tareas registradas.
POST /tasks: crea una  tarea.
PUT /tasks/:id: actualiza el estado de una tarea.
DELETE /tasks/:id: permite eliminar una tarea existente.

---

## Uso de IA

### Herramientas usadas

- **ChatGPT**

### Ejemplos de prompts

- "Dame una estructura básica para un proyecto Node.js + Express con SQLite"
- "Querys para eliminar, editar, crear un registro en SQLite con sqlite3?"
- "haz un formulario sencillo en React, un campo de texto para el nombre de la tarea y un botón de añadir"
- "Cómo agrego un checkbox que tache el nombre de la tarea cuando se marca como completada?"
- "Genera un .gitignore para un proyecto en Node + React.js"
- "Mejora el CSS de esta interfaz para que se vea más llamativa"

### Qué generó la IA

Utilicé ChatGPT como apoyo principalmente en la fase inicial del proyecto, para definir una estructura base tanto del backend como del frontend.

En el backend, tomé como referencia sugerencias para la configuración inicial y el archivo de base de datos (`db.js`). A partir de ahí, ajusté la creación de la tabla, agregando un constraint en el campo `status` (`CHECK(status IN ('Completed', 'Incomplete'))`) y renombrando columnas para mejorar la claridad del modelo de datos.

También me apoyé en ChatGPT para validar y construir las consultas SQL necesarias para las operaciones CRUD, asegurando su correcto funcionamiento con sqlite3 en Node.js.

En el frontend, utilicé sugerencias para iniciar la estructura en React y construir un formulario básico. La integración con la API, el manejo del estado y la lógica de interacción fueron desarrollados y ajustados manualmente. La funcionalidad de marcar tareas como completadas (incluyendo el tachado visual) se implementó con apoyo puntual de la IA.

Adicionalmente, utilicé la IA como apoyo en tareas puntuales como la generación del `.gitignore` y pequeños ajustes de estilos para mejorar la presentación de la interfaz.

---

## Debugging

### Errores encontrados

**1. CORS bloqueado**
Al probar el frontend consumiendo la API, el navegador bloqueaba las peticiones. La solución fue instalar 'cors' y agregando 'app.use(cors())' en el backend.

**2. Carpeta '/database' no existía**
SQLite intentaba abrir el archivo 'tasks.db' pero la carpeta no existía y lanzaba error al iniciar. La solución fue crear la carpeta manualmente y agregar un '.gitkeep' para que Git la rastreara sin necesidad de subir la base de datos.

**3. La lista de tareas no se actualizaba en pantalla**
Después de crear o eliminar una tarea, la interfaz no reflejaba el cambio hasta que se recargaba la página. La solución fue llamar 'setTasks(data)' después de cada acción para actualizar el estado y que React renderizara la lista automáticamente.


### ¿Cómo Validé las respuestas de la IA?

Cada vez que la IA me daba una solución la probaba directamente el código y el funcionamiento de la app, revisando la consola del navegador y los logs del backend.

---

## Explicación técnica

### ¿Cómo se comunican frontend y backend?

El frontend usa la Fetch API del navegador para hacer peticiones HTTP al backend. Ambos corren en 'localhost' pero en puertos distintos (3000 y 3001). El backend tiene 'cors' habilitado para permitir las peticiones, y todos los datos se envían en JSON.

### ¿Cómo se almacenan los datos?

Las tareas se guardan en el archivo SQLite 'database/tasks.db'. SQLite no necesita un servidor aparte, todo queda en el archivo local. Desde el backend, el módulo 'sqlite3' de Node.js ejecuta los queries directamente.

### ¿Qué mejoraría con más tiempo?

- Agregar una pantalla de login para que cada usuario tenga sus propias tareas.
- Hacer el formulario de creación más completo (descripción, fecha límite, prioridad).
- Poder editar el nombre de una tarea ya creada.
- Agregar filtros o una opción para ordenar las tareas por estado.
- Migrar la base de datos a PostgreSQL u otra base de datos.
- Escribir tests unitarios para los endpoints del backend.
- Escalar la aplicación usando contenedores (Docker) con Kubernetes, permitiendo múltiples instancias para soportar mayor tráfico.
- Mejorar rendimiento y seguridad mediante uso de caché en los endpoints.
