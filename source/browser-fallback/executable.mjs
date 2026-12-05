// This optional package includes its browser bytes; it performs no browser download.
import chromium from '@sparticuz/chromium';
console.log(await chromium.executablePath());
