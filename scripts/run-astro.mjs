import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const task = process.argv[2] ?? 'dev';
const extraArgs = process.argv.slice(3);
const astroBins = [
  fileURLToPath(new URL('../node_modules/astro/bin/astro.mjs', import.meta.url)),
  fileURLToPath(new URL('../node_modules/astro/astro.js', import.meta.url)),
];
const astroBin = astroBins.find((path) => existsSync(path));

if (!astroBin) {
  console.error('Astro CLI was not found. Run npm install first.');
  process.exit(1);
}

const commands = {
  dev: [[process.execPath, [astroBin, 'dev', ...extraArgs]]],
  build: [[process.execPath, [astroBin, 'build', ...extraArgs]]],
  check: [[process.execPath, [astroBin, 'check', ...extraArgs]]],
  preview: [[process.execPath, [astroBin, 'preview', ...extraArgs]]],
};

if (!commands[task]) {
  console.error(`Unknown task: ${task}`);
  process.exit(1);
}

const env = {
  ...process.env,
  ASTRO_TELEMETRY_DISABLED: '1',
};

for (const [command, args] of commands[task]) {
  await run(command, args);
}

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      env,
      shell: false,
      stdio: 'inherit',
    });

    child.on('error', reject);
    child.on('exit', (code) => {
      if (code === 0) {
        resolve();
        return;
      }

      reject(new Error(`${command} ${args.join(' ')} exited with ${code}`));
    });
  });
}
