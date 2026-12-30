import type * as NodeFs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

/**
 * O `fs` sem o tratamento do Electron para `.asar`. No `fs` comum do Electron, um `app.asar` é lido
 * como pasta: extrair, apagar ou trocar a pasta de um app feito em Electron (Ateliê) falha, ou deixa
 * o arquivo aberto. Fora do Electron (testes) é o `fs` do Node.
 */
const load = createRequire(path.join(process.cwd(), 'plain-fs.js'));

export const plainFs: typeof NodeFs = load(
  process.versions['electron'] ? 'original-fs' : 'node:fs',
);
