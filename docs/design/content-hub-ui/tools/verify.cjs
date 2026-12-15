/* Run from package root with Node and TypeScript available. Static source validation only. */
const fs=require('fs'),path=require('path'),assert=require('assert');
let ts;try{ts=require('typescript')}catch{const {execSync}=require('child_process');ts=require(path.join(execSync('npm root -g',{encoding:'utf8'}).trim(),'typescript'))}
const report=JSON.parse(fs.readFileSync('docs/conversion-report.json','utf8'));
const nodes=JSON.parse(fs.readFileSync('docs/node-bindings.json','utf8'));
const actions=JSON.parse(fs.readFileSync('docs/action-map.json','utf8'));
const images=JSON.parse(fs.readFileSync('docs/image-references.json','utf8'));
const files=fs.readdirSync('src',{recursive:true}).filter(f=>/\.tsx?$/.test(f));let refs=new Set(), actionRefs=new Set(), errors=[];
for(const f of files){const source=fs.readFileSync(path.join('src',f),'utf8');const ast=ts.createSourceFile(f,source,ts.ScriptTarget.Latest,true,f.endsWith('.tsx')?ts.ScriptKind.TSX:ts.ScriptKind.TS);for(const d of ast.parseDiagnostics??[])errors.push(f+': '+ts.flattenDiagnosticMessageText(d.messageText,' '));const result=ts.transpileModule(source,{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.CommonJS,isolatedModules:true},reportDiagnostics:true,fileName:f});for(const d of result.diagnostics??[])if(d.category===ts.DiagnosticCategory.Error)errors.push(f+': '+ts.flattenDiagnosticMessageText(d.messageText,' '));
 if(f.startsWith('screens')||f==='QuickActionsSheet.tsx'){
  for(const match of source.matchAll(/<(V|T|Action|Glyph|Picture|Field|Choice) id=\{("(?:[^"\\]|\\.)*")\} s=\{(\d+)\}/g)){const [,kind,idRaw,sRaw]=match,id=JSON.parse(idRaw),s=+sRaw;assert(nodes[id],`Missing node ${id}`);assert(s>=0&&s<report.styleVariants,`Invalid style ${s} for ${id}`);assert(!refs.has(id),`Duplicate node ${id}`);refs.add(id);if(['Action','Field','Choice'].includes(kind)){assert(actions[id],`Missing action ${id}`);actionRefs.add(id);}if(kind==='Picture')assert(images[id],`Missing image ${id}`);}
  for(const match of source.matchAll(/ target="([A-Za-z]+)"/g))assert(report.screenMap[match[1]],`Unknown route ${match[1]}`);
 }
}
assert.equal(errors.length,0,errors.join('\n'));assert.equal(Object.keys(report.screenMap).length,27);assert.equal(fs.readdirSync('src/screens').length,27);assert.equal(refs.size,Object.keys(nodes).length);assert.equal(actionRefs.size,Object.keys(actions).length);for(const [id,m] of Object.entries(report.screenMap)){assert(fs.existsSync('reference/stitch-export/'+m.source),`Missing original ${id}`);assert(fs.existsSync('src/screens/'+id+'.tsx'));assert(fs.existsSync('docs/screens/'+id+'.md'));}for(const a of Object.values(actions))if(a.target)assert(report.screenMap[a.target]);
console.log(JSON.stringify({status:'PASS',check:'TypeScript/TSX parse and transpile (not host typecheck), manifest consistency, unique IDs, style indices, route references, source completeness',files:files.length,screens:27,nodes:refs.size,controls:actionRefs.size,images:Object.keys(images).length,nativeRuntimeTested:false},null,2));
