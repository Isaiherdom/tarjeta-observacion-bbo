# Despliegue — Tarjeta de Observación al Comportamiento en Seguridad (PEM)

Mismo esquema usado en `encuesta-satisfaccion` (PEM-FORMA-CAD-01): GitHub Pages
para el sitio, Google Apps Script + Google Sheets para el registro de datos.

## 1. Crear el Google Sheet + Apps Script

1. Entra a [sheets.google.com](https://sheets.google.com) y crea una hoja de
   cálculo nueva. Nómbrala, por ejemplo, **"Tarjeta de Observación BBO — PEM"**.
2. Menú **Extensiones > Apps Script**.
3. Borra el contenido de `Code.gs` que aparece por defecto y pega el contenido
   completo del archivo `Code.gs` de este repositorio.
4. Guarda el proyecto (ícono de disco o `Ctrl+S`).
5. Click en **Implementar > Nueva implementación**.
   - Tipo: **Aplicación web**.
   - Descripción: `Tarjeta BBO v1`.
   - Ejecutar como: **Yo** (tu cuenta).
   - Quién tiene acceso: **Cualquier usuario**.
6. Click en **Implementar**. La primera vez Google pedirá autorizar permisos
   (tu cuenta, "Ir a [nombre del proyecto] (no seguro)" > Permitir — es tu
   propio script, es seguro).
7. Copia la **URL de la aplicación web** (termina en `/exec`).

## 2. Conectar la app con el script

1. Abre `index.html` de este repositorio.
2. Busca la línea:
   ```js
   const CONFIG = {
     GOOGLE_SCRIPT_URL: "PEGAR_AQUI_LA_URL_DEL_APPS_SCRIPT"
   };
   ```
3. Reemplaza el texto entre comillas por la URL que copiaste en el paso 1.7.
4. Guarda el archivo.

## 3. Publicar en GitHub Pages

1. Crea el repositorio en GitHub: **tarjeta-observacion-bbo** (público, para
   que GitHub Pages funcione en el plan gratuito).
2. Sube estos archivos (`index.html`, `Code.gs`, `DEPLOY.md`) a la rama `main`.
   Puedes arrastrarlos desde la interfaz web de GitHub ("Add file > Upload
   files") o por línea de comandos:
   ```bash
   git init
   git add .
   git commit -m "Tarjeta de Observación BBO - versión inicial"
   git branch -M main
   git remote add origin https://github.com/<tu-usuario>/tarjeta-observacion-bbo.git
   git push -u origin main
   ```
3. En el repositorio, ve a **Settings > Pages**.
4. En **Source**, selecciona la rama `main` y la carpeta `/ (root)`.
5. Guarda. En unos minutos tu tarjeta estará disponible en:
   ```
   https://<tu-usuario>.github.io/tarjeta-observacion-bbo/
   ```
   (siguiendo el mismo patrón que
   `isaiherdom.github.io/encuesta-satisfaccion`).

## 4. Probar

1. Abre el enlace de GitHub Pages.
2. Llena la tarjeta completa y confirma al final.
3. Verifica que aparezca una fila nueva en la pestaña **Respuestas** del
   Google Sheet.
4. Si ves el mensaje "No se pudo enviar", revisa que la URL del paso 2 esté
   completa y que la implementación de Apps Script siga activa (Implementar >
   Administrar implementaciones).

## Notas

- Cada envío crea una fila nueva en la hoja **Respuestas** (se crea sola la
  primera vez que llega un envío, con encabezados en negrita).
- La columna **Datos completos (JSON)** guarda el detalle íntegro de cada
  ítem S/CR marcado, por si se necesita auditoría más fina que el resumen por
  categoría.
- Esta versión no envía correo (a diferencia de la encuesta de satisfacción).
  Si más adelante quieres notificación por EmailJS, se puede añadir siguiendo
  el mismo patrón que `Reporte-GasJack`.
- Si cambias de cuenta de Google o necesitas regenerar el enlace del script,
  repite el paso 1.5 en adelante — la URL cambia con cada nueva
  implementación (no con cada edición).
