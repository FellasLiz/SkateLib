import fs from 'node:fs';
const data=JSON.parse(fs.readFileSync(new URL('../src/data/tricks.json',import.meta.url),'utf8'));
const ids=new Set(), names=new Map(), errors=[];
const groups={};
for(const t of data){
 groups[t.group]=(groups[t.group]||0)+1;
 if(ids.has(t.id)) errors.push(`Duplicate id: ${t.id}`); ids.add(t.id);
 const key=t.name.trim().toLowerCase();
 if(names.has(key)) errors.push(`Duplicate name: ${t.name} (${names.get(key)}, ${t.id})`); else names.set(key,t.id);
 for(const f of ['id','name','group','subgroup','description','difficulty','tier','sources']) if(t[f]===undefined||t[f]===null||t[f]==='') errors.push(`Missing ${f}: ${t.id}`);
 if(t.difficulty<1||t.difficulty>10) errors.push(`Difficulty out of range: ${t.id}`);
 if(!Array.isArray(t.sources)||!t.sources.length) errors.push(`No sources: ${t.id}`);
 if(t.parentId&&!data.some(p=>p.id===t.parentId)) errors.push(`Broken parent link: ${t.id} -> ${t.parentId}`);
 for(const p of t.prerequisites||[]) if(!ids.has(p)&&!data.some(x=>x.id===p)) errors.push(`Broken prerequisite: ${t.id} -> ${p}`);
}
console.log(`Total entries: ${data.length}`);
console.log(`Base entries: ${data.filter(t=>!t.parentId).length}`);
console.log(`Generated stance labels: ${data.filter(t=>t.parentId).length}`);
console.log('Counts by group:'); for(const [g,n] of Object.entries(groups)) console.log(`  ${g}: ${n}`);
console.log(`Validation: ${errors.length?'FAILED':'PASSED'}`);
for(const e of errors) console.error(` - ${e}`);
if(errors.length) process.exitCode=1;
