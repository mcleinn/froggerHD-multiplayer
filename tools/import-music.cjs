const fs = require('node:fs');
const path = require('node:path');

const source = process.argv[2];
if (!source || path.extname(source).toLowerCase() !== '.mp3') {
  throw new Error('Usage: node tools/import-music.cjs "path/to/theme.mp3"');
}
const destination = path.resolve(__dirname, '../original/audio/music.mp3');
fs.copyFileSync(source, destination, fs.constants.COPYFILE_EXCL);
console.log(`Installed local music: ${destination}`);
