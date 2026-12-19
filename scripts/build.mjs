// index.html'i uygulamanın web klasörüne (www/) kopyalar.
import { mkdirSync, copyFileSync } from 'node:fs';
mkdirSync('www', { recursive: true });
copyFileSync('index.html', 'www/index.html');
console.log('www/index.html hazır');
