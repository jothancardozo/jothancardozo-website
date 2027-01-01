import { cpSync } from 'node:fs';
const root = 'node_modules/@sveltia/cms/';
for (const name of ['chunks','sveltia-cms.js','sveltia-cms-sw.js']) {
  cpSync(root+'dist/'+name, 'public/admin/'+name, {recursive:true, filter:path=>!path.endsWith('.map')});
}
cpSync(root+'LICENSE.txt','public/admin/LICENSE.txt');
