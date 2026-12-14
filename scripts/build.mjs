import { cp, mkdir, rm, writeFile, readFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
const load = async path => JSON.parse(await readFile(new URL(path,root),'utf8'));
const pkg = await load('package.json');
const registry = await load('registry.json');
const { components } = await load('component-pack-map.json');
await rm(dist,{recursive:true,force:true});
await mkdir(dist,{recursive:true});
for (const file of ['index.html','halftone-relay-ui.js','components.css','LICENSE','registry.json','llms.txt','llm.txt','llms-full.txt','custom-elements.json','SUPPORT.md','declarative','shared',...components.map(c=>c.slug)]) {
  await cp(new URL(file,root),new URL(file,dist),{recursive:true});
}
await mkdir(new URL('r/',dist));
for (const item of registry.items) {
  const files = await Promise.all(item.files.map(async file=>({...file,content:await readFile(new URL(file.path,root),'utf8')})));
  await writeFile(new URL('r/'+item.name+'.json',dist),JSON.stringify({$schema:'https://ui.shadcn.com/schema/registry-item.json',...item,files},null,2)+'\n');
}
const sha=process.env.GITHUB_SHA??null;
if(sha!==null&&!/^[0-9a-f]{40}$/.test(sha))throw new Error('Invalid GITHUB_SHA');
await writeFile(new URL('version.json',dist),JSON.stringify({version:pkg.version,commit:sha},null,2)+'\n');
await writeFile(new URL('.nojekyll',dist),'');
await mkdir(new URL('src/',dist));
await writeFile(new URL('src/index.js',dist),"export * from '../halftone-relay-ui.js';\n");
await writeFile(new URL('src/components.css',dist),"@import '../components.css';\n");
await writeFile(new URL('src/relay.css',dist),"@import '../components.css';\n@import '../shared/gallery.css';\n");
console.log('Static gallery, six standalone demos and source registry ready in dist.');
