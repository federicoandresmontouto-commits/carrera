# Seguimiento de carrera · UCEMA

Página para que cada alumno siga su carrera de grado de UCEMA. Elige su carrera, ingresa su nombre y apellido, y ve su seguimiento.

## Qué tiene

- `public/index.html`: la página completa (elegir carrera, nombre y apellido, seguimiento).
- `public/carreras.js`: las 14 carreras de grado con sus materias por año, y las opciones de doble titulación.
- `wrangler.toml`: configuración para publicar en Cloudflare como sitio estático.

## Cómo funciona

- No hay base de datos ni servidor. Cada alumno guarda sus datos en el navegador donde los carga.
- Las materias de cada año se ubican en 1° cuatrimestre, 2° cuatrimestre o "Sin asignar". Se arrastran o se eligen en el selector de cada materia.
- La doble titulación se elige al final de cada carrera. Se pueden cambiar cuando quieras, y el avance de cada una queda guardado aparte.
- Si alguien borra los datos del navegador, pierde su seguimiento. Por eso conviene usar **Exportar datos** de vez en cuando.

## Cómo publicar

1. Crear un repositorio en GitHub y subir la carpeta `ucema-seguimiento` completa (con `wrangler.toml` y `public/`).
2. En Cloudflare, crear un Worker conectado al repositorio (Workers & Pages → Create → Import a repository). Dejar el comando de deploy como `npx wrangler deploy`.
3. Cada cambio que subas al repositorio se publica solo.

## Para revisar

- Las materias y las doble titulaciones salen de las páginas de cada carrera en ucema.edu.ar. Las páginas no indican en qué cuatrimestre cae cada materia, así que eso lo ubica cada alumno.
- Abogacía, Actuario, Ingeniería en IA e Ingeniería en Informática no tienen opciones de doble titulación publicadas.
