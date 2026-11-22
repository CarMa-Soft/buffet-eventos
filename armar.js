// Arma la versión web (iPhone / Android / cualquier navegador) a partir de ../buffet.html.
// Uso: node armar.js   (se corre de nuevo cada vez que cambia buffet.html)
// Agrega lo que necesita el celular para "instalarla" en la pantalla de inicio y funcionar sin conexión.
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..', 'buffet.html');
let html = fs.readFileSync(src, 'utf8');

const head = `<title>Buffet de Eventos</title>
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="Buffet">
<meta name="theme-color" content="#1f2937">
<link rel="apple-touch-icon" href="icon-180.png">
<link rel="icon" type="image/png" href="icon-192.png">
<link rel="manifest" href="manifest.webmanifest">`;
if (html.split('<title>Buffet de Eventos</title>').length !== 2) throw new Error('No encontré el <title> de la app');
html = html.replace('<title>Buffet de Eventos</title>', head);

// Guardado sin conexión (service worker) y pedido de almacenamiento persistente
const tail = `<script>
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
</script>
</body>`;
const i = html.lastIndexOf('</body>');
if (i < 0) throw new Error('No encontré </body>');
html = html.slice(0, i) + tail + html.slice(i + '</body>'.length);

const out = path.join(__dirname, 'index.html');
const prev = fs.existsSync(out) ? fs.readFileSync(out, 'utf8').replace(/\r\n/g, '\n') : '';
if (prev === html.replace(/\r\n/g, '\n')){ console.log('Sin cambios: la versión web ya está al día'); process.exit(0); }
fs.writeFileSync(out, html);

// Versión de la caché: cambia solo cuando cambia la app, para que los celulares tomen la versión nueva
const sw = fs.readFileSync(path.join(__dirname, 'sw.js'), 'utf8').replace(/const CACHE = 'buffet-[^']*';/, `const CACHE = 'buffet-${Date.now()}';`);
fs.writeFileSync(path.join(__dirname, 'sw.js'), sw);
console.log('Listo: index.html y sw.js actualizados');
