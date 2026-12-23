# OPK-GLUCOSA

Aplicación web para llevar el control de la glucosa: registro de lecturas, metas según el tipo de control (general, diabetes o embarazo), historial con foto del glucómetro, gráfica, ideas de comidas y reporte PDF para el médico.

Hecha por **OPK**.

## Funciones

- Inicio de sesión con Google (solo correos autorizados)
- Registro de lecturas: en ayunas, antes de comer, 1, 2 o 3 horas después de comer, antes de dormir
- Análisis al momento con metas de referencia de la American Diabetes Association
- Foto del glucómetro guardada con cada lectura
- Historial, gráfica de 7, 14 o 30 días y resumen por momento
- Reporte PDF para el médico
- Ideas de comidas (método del plato)
- Se puede instalar en el celular como app

## Tecnología

- HTML, CSS y JavaScript (un solo `index.html`)
- [Supabase](https://supabase.com): base de datos, inicio de sesión y almacenamiento de fotos

## Estructura

```
index.html        La aplicación
manifest.json     Datos para instalarla como app
sw.js             Service worker
icon-*.png        Íconos
sql/              Scripts para crear la base de datos en Supabase (correr en orden)
supabase/         Función opcional de lectura con IA (no se usa por ahora)
```

## Instalar tu propia copia

1. Crea un proyecto en Supabase.
2. En **SQL Editor**, corre los archivos de `sql/` en orden (01, 02, 03…). En `02-acceso-google.sql` pon los correos que tendrán acceso.
3. Activa Google en **Authentication → Sign In / Providers**.
4. En `index.html` cambia `SUPABASE_URL` y `SUPABASE_KEY` por los de tu proyecto (la llave *publishable*).
5. En **Authentication → URL Configuration** agrega la dirección donde publiques la página.

## Aviso

Esta aplicación es un registro personal. No reemplaza la evaluación ni las indicaciones de un médico.
