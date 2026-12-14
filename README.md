# Seguimiento de carrera · UCEMA

Página con las 14 carreras de grado de la Universidad del CEMA. Cada persona ingresa su nombre y apellido y lleva su seguimiento en su propio navegador. No hay base de datos.

## Cómo funciona

- Inicio: lista de carreras. Al elegir una, se pide nombre y apellido.
- Cada carrera muestra sus años (plegables, con promedio), los cuatrimestres (las materias que la web no asigna quedan en "Sin asignar" hasta que las arrastres) y las insignias (honores, beca, intercambio).
- Estados: pendiente, cursando, aprobada. Al aprobar se puede cargar la nota (1 a 10).
- Doble titulación: se elige desde un desplegable al final de la página. No copia la otra carrera: muestra solo las materias que faltan y las que son comunes.
- Materias en común: si una materia tiene el mismo nombre en la carrera principal y en la doble, comparten estado y nota. Aprobarla en una la aprueba en la otra.
- Exportar PDF, exportar e importar datos (JSON), reiniciar carrera y cambiar de persona.

## Logo

Copiá el archivo del logo de UCEMA en `public/logo-ucema.png`. Si no existe, la página muestra el nombre en texto.

## Publicar en Cloudflare

1. Subí esta carpeta a un repositorio de GitHub.
2. En Cloudflare, Workers & Pages → Create → Import a repository, y conectá el repositorio.
3. El archivo `wrangler.toml` ya indica que se sirve la carpeta `public`. No hace falta comando de build.

## Archivos

- `public/index.html`: la página completa (diseño, lógica, PDF).
- `public/carreras.js`: las carreras, sus colores, materias por año y opciones de doble titulación.
- `wrangler.toml`: configuración de Cloudflare.
