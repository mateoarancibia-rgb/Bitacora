# Finanzas 2027

App personal de finanzas para el celular. Se abre en `finanzas/app.html` y se instala con «Agregar a inicio».

- **Los datos no están aquí.** Viven solo en el teléfono. En esta carpeta no se escriben montos, metas ni nombres.
- **Todo está en `app.html`**: estilos, íconos, cálculos y pantallas. Al principio del archivo hay una guía con el formato de los datos y de los códigos que se pegan en la app.
- **`buzon.json` es el buzón de cambios.** Claude deja ahí cambios cifrados (AES-256-GCM) y la app los toma al abrirse. La llave está solo en el teléfono: nunca se escribe en esta carpeta. El formato está en la guía de `app.html`. Al publicar una versión nueva de la app, no reemplaces este archivo.
- **Al cambiar algo**, sube el número de `C` en `sw.js` para que el teléfono tome la versión nueva sin internet.
- **Tiene que abrir en iOS 13.4.** La guía de `app.html` dice qué no usar.
- No toca nada de la Bitácora, que vive en la carpeta de arriba con su propio `sw.js`.

Letra: Archivo, licencia SIL OFL (`archivo-licencia.txt`). Íconos: Lucide, licencia ISC.
