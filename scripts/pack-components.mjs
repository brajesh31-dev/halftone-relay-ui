import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, rm, readFile, writeFile, copyFile, readdir, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const dest=join(root,'component-dist');
const temp=await mkdtemp(join(tmpdir(),'halftone-component-pack-'));
const registry='https://npm.pkg.github.com';
const npm=process.platform==='win32'?'npm.cmd':'npm';
const run=(cwd,args)=>execFileSync(npm,args,{cwd,encoding:'utf8',stdio:['ignore','pipe','inherit'],timeout:60000});
const list=async p=>JSON.parse(await readFile(join(root,p),'utf8'));
const {components}=await list('component-pack-map.json');
const umbrella=await list('package.json');
const packageRepository='git+https://github.com/brajesh31-dev/halftone-relay-ui.git';
const output=[];
const validFile=p=>typeof p==='string'&&/^[a-z0-9][a-z0-9_.-]*(\/[a-z0-9][a-z0-9_.-]*)*$/i.test(p)&&!p.split('/').some(x=>x==='.'||x==='..');
try {
  assert.equal(components.length,6);
  assert.equal(new Set(components.map(c=>c.slug)).size,components.length);
  for(const {slug,tag,files} of components){
    assert.match(slug,/^[a-z]+(?:-[a-z]+)*$/);
    assert.match(tag,/^relay-[a-z]+$/);
    const packageRoot=join(temp,slug);
    await mkdir(packageRoot);
    const id='@brajesh31-dev/halftone-relay-ui-'+slug;
    const manifest={
      name:id,version:umbrella.version,description:slug.replaceAll('-',' ')+' · Halftone Relay UI',type:'module',license:'MIT',
      author:'Brajesh Kumar',repository:{type:'git',url:packageRepository,directory:slug},
      publishConfig:{registry},exports:{'.':'./'+slug+'/index.js','./styles.css':'./'+slug+'/styles.css','./package.json':'./package.json'},
      files:[slug,'shared','LICENSE','README.md'],sideEffects:['./'+slug+'/index.js','**/*.css'],
    };
    assert(!('dependencies'in manifest));
    const seen=new Set();
    for(const {source,target} of files){
      assert(validFile(source)&&validFile(target),'Unsafe component path');
      assert(!seen.has(target),'Duplicate package target');seen.add(target);
      assert((await stat(resolve(root,source))).isFile(),'Missing source '+source);
      const next=resolve(packageRoot,target);
      await mkdir(dirname(next),{recursive:true});
      await copyFile(resolve(root,source),next);
    }
    await copyFile(join(packageRoot,slug,'README.md'),join(packageRoot,'README.md'));
    await writeFile(join(packageRoot,'package.json'),JSON.stringify(manifest,null,2)+'\n');
    const [{filename,files:packed}]=JSON.parse(run(packageRoot,['pack','--ignore-scripts','--json']));
    const included=packed.map(x=>x.path);
    for(const x of seen)assert(included.includes(x),'Missing packed file '+x);
    for(const other of components)if(other.slug!==slug)assert(!included.some(x=>x.startsWith(other.slug+'/')),'Unrelated control bundled: '+other.slug);
    const tar=join(packageRoot,filename);
    const consumer=join(temp,'consumer-'+slug);
    await mkdir(consumer);
    await writeFile(join(consumer,'package.json'),'{"name":"halftone-offline-probe","private":true,"type":"module"}\n');
    run(consumer,['install','--offline','--no-audit','--ignore-scripts','--no-fund',tar]);
    execFileSync(process.execPath,['--input-type=module','-e',`
import assert from 'node:assert/strict';
import {access} from 'node:fs/promises';
const [name, tag] = process.argv.slice(1);
const registered = new Map();
globalThis.HTMLElement = class {};
globalThis.customElements = {get:name=>registered.get(name),define:(name,c)=>registered.set(name,c)};
const lib=await import(name);
assert.equal(Object.keys(lib).length,1);
assert.deepEqual([...registered.keys()],[tag]);
await access(new URL(import.meta.resolve(name+'/styles.css')));
`, id,tag],{cwd:consumer,stdio:'inherit'});
    output.push([tar,filename]);
  }
  await mkdir(dest,{recursive:true});
  for(const file of await readdir(dest)) {
    assert(file.endsWith('.tgz'),'Unrecognized file in component-dist: '+file);
    await rm(join(dest,file));
  }
  for(const [path,name] of output)await copyFile(path,join(dest,name));
  console.log('Verified '+output.length+' separately installed, dependency-free component archives in component-dist/.');
} finally { await rm(temp,{recursive:true,force:true}); }
