# Buffet de Eventos — versión web

Versión para celulares (iPhone / Android) de la app Buffet de Eventos, publicada con GitHub Pages.
Se abre desde el navegador, se agrega a la pantalla de inicio y funciona sin conexión.
Requiere una clave de activación por equipo.

Las instrucciones de uso y las limitaciones están en `LEEME - iPhone y celulares.txt`.

## Actualizar
`index.html` se genera a partir de `buffet.html` (versión de escritorio, que no está en este repositorio):

```
node armar.js
```

Después se sube el cambio y GitHub Pages publica la versión nueva.
