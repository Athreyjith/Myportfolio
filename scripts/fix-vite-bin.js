import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function chmodPlusX(targetPath) {
  try {
    if (!fs.existsSync(targetPath)) return false;

    // chmod mode + execute for user/group/other
    fs.chmodSync(targetPath, 0o755);
    return true;
  } catch {
    // ignore; CI might run on filesystem that doesn't allow chmod
    return false;
  }
}

function main() {
  // Vite bin path expected by npm scripts
  const viteBin = path.join(process.cwd(), 'node_modules', '.bin', 'vite');

  // If it exists but isn't executable in CI, chmod it.
  chmodPlusX(viteBin);
}

main();

