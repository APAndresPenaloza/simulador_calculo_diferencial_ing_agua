// node pruebas/version.js   ·   Pone ?v=… a los archivos que carga index.html, según su contenido, para que nadie se quede con una mezcla de archivos viejos y nuevos. Se corre después de cambiar algo de js/, css/ o lib/.
const fs = require('node:fs'), path = require('node:path'), { createHash } = require('node:crypto');
const INDEX = path.join(__dirname, '..', 'index.html'), RE = /((?:src|href)="((?:js|css|lib)\/[^"?]+\.(?:js|css)))(?:\?v=\w+)?"/g;
const version = () => { const h = createHash('sha256'); for (const [, , f] of fs.readFileSync(INDEX, 'utf8').matchAll(RE)) h.update(fs.readFileSync(path.join(__dirname, '..', f))); return h.digest('hex').slice(0, 8); };
module.exports = { version };
if (require.main === module) { const v = version(); fs.writeFileSync(INDEX, fs.readFileSync(INDEX, 'utf8').replace(RE, `$1?v=${v}"`)); console.log(v); }
