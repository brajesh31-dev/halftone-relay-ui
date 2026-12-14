import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { posix } from 'node:path';
import test from 'node:test';

const root=new URL('../',import.meta.url);
const read=path=>readFileSync(new URL(path,root),'utf8');
const json=path=>JSON.parse(read(path));
const pkg=json('package.json');
const manifest=json('custom-elements.json');
const {components}=json('component-pack-map.json');
const registry=json('registry.json');
const roots=[...components.map(({slug})=>slug),'shared'];
const support=['llms.txt','llm.txt','llms-full.txt','custom-elements.json','SUPPORT.md','declarative'];

test('standalone elements, umbrella exports and manifest agree on the six tags',()=>{
  assert.equal(components.length,6);
  assert.equal(new Set(components.map(c=>c.slug)).size,6);
  assert.equal(new Set(components.map(c=>c.tag)).size,6);
  assert.equal(manifest.modules.length,6);
  assert.equal(pkg.customElements,'custom-elements.json');
  assert.equal(pkg.exports['.'],'./halftone-relay-ui.js');
  assert.equal(pkg.exports['./components.css'],'./components.css');
  assert.equal(pkg.exports['./custom-elements.json'],'./custom-elements.json');
  for(const {slug,tag} of components){
    const path=slug+'/index.js';
    const mod=manifest.modules.find(m=>m.path===path);
    assert(mod);
    assert(mod.declarations.some(d=>d.customElement&&d.tagName===tag&&d.events.some(e=>e.name==='relay-change')));
    assert(mod.exports.some(e=>e.kind==='custom-element-definition'&&e.name===tag));
    assert.equal(pkg.exports['./'+slug],'./'+path);
    assert.equal(pkg.exports['./'+slug+'/styles.css'],'./'+slug+'/styles.css');
    assert(read(slug+'/index.html').includes('<'+tag));
    assert(read(slug+'/index.html').includes('src="./index.js"'));
  }
});
test('each component dependency graph and archive map excludes unrelated controls',()=>{
  for(const {slug,tag,files} of components){
    const supplied=new Set(files.map(f=>f.source));
    assert.equal(supplied.size,files.length);
    assert.equal(new Set(files.map(f=>f.target)).size,files.length);
    assert(supplied.has('LICENSE'));
    const visited=new Set();
    const registrations=[];
    const visit=path=>{
      if(visited.has(path))return;visited.add(path);
      assert(supplied.has(path),slug+' is missing its dependency '+path);
      const source=read(path);
      if(path.endsWith('.js')){
        for(const match of source.matchAll(/customElements\.define\('([^']+)'/g))registrations.push(match[1]);
      }
      const dependencies=[...source.matchAll(/(?:from\s*|@import\s*)['"]([^'"]+)['"]/g)].map(m=>m[1]);
      for(const d of dependencies){
        const next=posix.normalize(posix.join(posix.dirname(path),d));
        assert(next.startsWith(slug+'/')||next.startsWith('shared/'),slug+' depends on unrelated path '+next);
        visit(next);
      }
    };
    visit(slug+'/index.js');visit(slug+'/styles.css');
    assert.deepEqual(registrations,[tag]);
    for(const {source,target} of files){
      assert(roots.includes(source.split('/')[0])||source==='LICENSE');
      assert(!source.split('/').includes('..'));
      assert.equal(target,source);
      assert(statSync(new URL(source,root)).isFile());
    }
  }
});
test('source-copy items match the pack map and contain portable paths',()=>{
  assert.equal(registry.items.length,components.length);
  for(const {slug,files} of components){
    const item=registry.items.find(i=>i.name===slug);
    assert.equal(item.type,'registry:file');
    assert.deepEqual(item.files.map(f=>[f.path,f.target]),files.map(f=>[f.source,'~/public/halftone-relay/'+f.target]));
  }
});
test('support documents are present and the singular LLM index is an exact alias',()=>{
  assert.equal(read('llm.txt'),read('llms.txt'));
  assert(!existsSync(new URL('src/',root)),'canonical root src/ has returned');
  for(const path of support){
    assert(pkg.files.includes(path),'package omits '+path);
    assert(read('scripts/build.mjs').includes("'"+path+"'"),'Pages build omits '+path);
  }
  const bare=read('declarative/index.html');
  for(const {tag,slug} of components){
    assert.match(bare,new RegExp('<'+tag+'(?:\\s|>)'));
    assert(read('llms.txt').includes(slug+'/README.md'));
    assert(read('llms-full.txt').includes('Tag: '+tag));
  }
  assert.match(bare,/<script type="module" src="\.\.\/halftone-relay-ui\.js"><\/script>/);
  assert.doesNotMatch(bare,/data-print-shop/);
  assert(read('SUPPORT.md').includes('SECURITY.md'));
});
