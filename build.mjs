import {build} from 'esbuild'; import fs from 'fs';
fs.mkdirSync('docs',{recursive:true});
await build({entryPoints:{app:'src/app.js',worker:'src/worker.js'},bundle:true,format:'esm',minify:true,outdir:'docs',external:['module','fs','path','url','node:*','worker_threads'],logLevel:'info'});
fs.copyFileSync('node_modules/@mujoco/mujoco/mujoco.wasm','docs/mujoco.wasm'); fs.copyFileSync('src/index.html','docs/index.html'); fs.writeFileSync('docs/.nojekyll','');
