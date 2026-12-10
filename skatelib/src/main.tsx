import React,{useMemo,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Search,ArrowUpRight,Filter,X,ChevronDown,ExternalLink,SlidersHorizontal} from 'lucide-react';
import tricks from './data/tricks.json';
import sources from './data/sources.json';
import './style.css';

type Trick=typeof tricks[number];
const groups=['All tricks','Flips & Rotations','Grabs & Airs','Grinds & Slides','Manuals & Balance','Lip Tricks & Stalls','Foundations','Handplants & Inverts','Plants, Wall & No-comply Tricks','Freestyle & Footwork'];
const tier=(n:number)=>n<=2?'Beginner':n<=4?'Novice':n<=6?'Intermediate':n<=8?'Advanced':'Pro';
const tierClass=(n:number)=>tier(n).toLowerCase();

function App(){
 const [query,setQuery]=useState('');
 const [group,setGroup]=useState('All tricks');
 const [subgroup,setSubgroup]=useState('All');
 const [difficulty,setDifficulty]=useState('all');
 const [stance,setStance]=useState('all');
 const [terrain,setTerrain]=useState('all');
 const [sort,setSort]=useState('name');
 const [showFilters,setShowFilters]=useState(false);
 const [selected,setSelected]=useState<Trick|null>(null);
 const [limit,setLimit]=useState(72);

 const filtered=useMemo(()=>{
  const q=query.trim().toLowerCase();
  const rows=(tricks as Trick[]).filter(t=>{
   const matchesQ=!q||[t.name,...t.aliases,t.group,t.subgroup,...t.tags].join(' ').toLowerCase().includes(q);
   const matchesDifficulty=difficulty==='all'||(difficulty==='1-2'?t.difficulty<=2:difficulty==='3-4'?t.difficulty>=3&&t.difficulty<=4:difficulty==='5-6'?t.difficulty>=5&&t.difficulty<=6:difficulty==='7-8'?t.difficulty>=7&&t.difficulty<=8:t.difficulty>=9);
   return matchesQ&&(group==='All tricks'||t.group===group)&&(subgroup==='All'||t.subgroup===subgroup)&&matchesDifficulty&&(stance==='all'||t.stanceOptions.includes(stance))&&(terrain==='all'||t.terrain.includes(terrain));
  });
  rows.sort((a,b)=>sort==='difficulty'?a.difficulty-b.difficulty:sort==='base'?Number(!!a.parentId)-Number(!!b.parentId):a.name.localeCompare(b.name));
  return rows;
 },[query,group,subgroup,difficulty,stance,terrain,sort]);
 const subgroups=useMemo(()=>['All',...Array.from(new Set((tricks as Trick[]).filter(t=>group==='All tricks'||t.group===group).map(t=>t.subgroup)))],[group]);
 const clear=()=>{setQuery('');setGroup('All tricks');setSubgroup('All');setDifficulty('all');setStance('all');setTerrain('all');setSort('name');setLimit(72)};
 return <div className="app">
  <header className="topbar">
   <button className="brand" onClick={clear}><span className="brand-mark">S</span><span>SKATE<span className="brand-accent">LIB</span><small>TRICK REFERENCE / EST. 2026</small></span></button>
   <div className="header-note">THE INDEPENDENT TRICK INDEX <span>•</span> {tricks.length} ENTRIES</div>
   <a className="source-link" href="#sources">Sources <ExternalLink size={14}/></a>
  </header>
  <main>
   <section className="hero">
    <div className="hero-copy">
     <div className="eyebrow"><span className="eyebrow-line"/> THE INDEPENDENT TRICK INDEX</div>
     <h1>KNOW YOUR<br/><em>TRICKS.</em></h1>
     <p>A growing field guide to skateboard trick names, families, aliases and the language of skateboarding.</p>
     <div className="hero-stats"><div><strong>{tricks.length.toLocaleString()}</strong><span>INDEX ENTRIES</span></div><div><strong>{new Set((tricks as Trick[]).map(t=>t.group)).size}</strong><span>TRICK FAMILIES</span></div><div><strong>{(tricks as Trick[]).filter(t=>!t.parentId).length}</strong><span>BASE ENTRIES</span></div></div>
    </div>
    <div className="hero-art"><div className="sunburst">S</div><div className="hero-stamp">PUSH<br/>YOUR<br/>KNOWLEDGE</div><div className="hero-caption">NO SHORTCUTS<br/>JUST THE INDEX</div></div>
   </section>
   <section className="library-section">
    <div className="section-head"><div><div className="eyebrow">01 / THE LIBRARY</div><h2>TRICK INDEX <span className="muted">({filtered.length})</span></h2></div><button className="filter-toggle" onClick={()=>setShowFilters(!showFilters)}><SlidersHorizontal size={16}/> {showFilters?'Hide filters':'Filters'}</button></div>
    <div className="searchbar"><Search size={19}/><input value={query} onChange={e=>{setQuery(e.target.value);setLimit(72)}} placeholder="Search tricks, aliases, categories…"/>{query&&<button onClick={()=>setQuery('')} aria-label="Clear search"><X size={16}/></button>}<kbd>SEARCH</kbd></div>
    <div className="group-tabs">{groups.map(g=><button key={g} className={group===g?'selected':''} onClick={()=>{setGroup(g);setSubgroup('All');setLimit(72)}}>{g}</button>)}</div>
    {showFilters&&<div className="filters-panel">
     <label>Subgroup<select value={subgroup} onChange={e=>setSubgroup(e.target.value)}>{subgroups.map(s=><option key={s}>{s}</option>)}</select></label>
     <label>Difficulty<select value={difficulty} onChange={e=>setDifficulty(e.target.value)}><option value="all">All levels</option><option value="1-2">Beginner · 1–2</option><option value="3-4">Novice · 3–4</option><option value="5-6">Intermediate · 5–6</option><option value="7-8">Advanced · 7–8</option><option value="9-10">Pro · 9–10</option></select></label>
     <label>Stance<select value={stance} onChange={e=>setStance(e.target.value)}><option value="all">Any stance</option>{['Regular','Fakie','Switch','Nollie'].map(x=><option key={x}>{x}</option>)}</select></label>
     <label>Terrain<select value={terrain} onChange={e=>setTerrain(e.target.value)}><option value="all">Any terrain</option>{['flat','ledge','rail','stairs','gap','manual pad','bank','bowl','mini ramp','vert','quarterpipe'].map(x=><option key={x} value={x}>{x}</option>)}</select></label>
     <label>Sort<select value={sort} onChange={e=>setSort(e.target.value)}><option value="name">A–Z</option><option value="difficulty">Difficulty</option><option value="base">Base entries first</option></select></label>
     <button className="text-btn" onClick={clear}>Reset filters</button>
    </div>}
    <div className="result-line"><span>SHOWING {Math.min(limit,filtered.length)} OF {filtered.length} ENTRIES</span><span>SELECT A CARD FOR DETAILS <ArrowUpRight size={13}/></span></div>
    <div className="trick-grid">{filtered.slice(0,limit).map(t=><article className="trick-card" key={t.id}>
     <div className="card-top"><span className="card-group">{t.group}</span><span className={'difficulty '+tierClass(t.difficulty)}>{t.difficulty}/10 · {tier(t.difficulty)}</span></div>
     <button className="card-title" onClick={()=>setSelected(t)}>{t.name}<ArrowUpRight size={15}/></button>
     <p>{t.description}</p>
     <div className="card-meta"><span>{t.subgroup}</span><span>{t.terrain.slice(0,2).join(' / ')}</span></div>
     <div className="card-bottom"><span className="stance-tags">{t.stanceOptions.slice(0,3).map(s=><i key={s}>{s}</i>)}</span>{t.parentId&&<span className="generated-tag">STANCE VARIANT</span>}</div>
    </article>)}</div>
    {filtered.length===0&&<div className="empty"><Search size={28}/><h3>No matching tricks</h3><p>Try a different name, alias or filter.</p></div>}
    {limit<filtered.length&&<button className="load-more" onClick={()=>setLimit(n=>n+72)}>LOAD MORE ENTRIES <ChevronDown size={16}/></button>}
   </section>
   <section className="sources-section" id="sources"><div className="eyebrow">02 / REFERENCE DESK</div><h2>SOURCES <span className="muted">/ {sources.length}</span></h2><p>Skate trick naming varies by region, era and skate context. These references informed the seed taxonomy; entries are not an official standardized list.</p><div className="source-list">{sources.map((s:any,i)=><a key={s.id} href={s.url} target="_blank" rel="noreferrer"><span className="source-number">{String(i+1).padStart(2,'0')}</span><span><strong>{s.title}</strong><small>{s.type}</small></span><ExternalLink size={16}/></a>)}</div><p className="disclaimer">Difficulty ratings are editorial browsing estimates. Generated stance labels are searchable references, not claims that every combination is conventional. Historical attributions are left blank when not verified. SkateLib is an independent fan-made reference project.</p></section>
  </main>
  <footer><span>SKATELIB © 2026</span><span>TRICK REFERENCE / KEEP IT ROLLING</span><span>V1.0.0</span></footer>
  {selected&&<div className="modal-backdrop" role="presentation" onClick={()=>setSelected(null)}><section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={e=>e.stopPropagation()}>
   <button className="modal-close" onClick={()=>setSelected(null)} aria-label="Close detail"><X/></button>
   <div className="eyebrow">{selected.group} / {selected.subgroup}</div><h2 id="detail-title">{selected.name}</h2>
   <div className="detail-badges"><span className={'difficulty '+tierClass(selected.difficulty)}>{selected.difficulty}/10 · {tier(selected.difficulty)}</span>{selected.variantType&&<span className="variant-badge">GENERATED STANCE LABEL</span>}</div>
   <p className="detail-description">{selected.description}</p>
   <div className="detail-columns">
    <div><h3>REFERENCE DATA</h3><dl><dt>Stance labels</dt><dd>{selected.stanceOptions.join(' / ')}</dd><dt>Direction labels</dt><dd>{selected.direction.length?selected.direction.join(' / '):'Not specified'}</dd><dt>Terrain tags</dt><dd>{selected.terrain.join(', ')}</dd><dt>Aliases</dt><dd>{selected.aliases.length?selected.aliases.join(', '):'No alternate names listed'}</dd><dt>Attribution</dt><dd>{selected.inventor||'Not verified'}{selected.year?` · ${selected.year}`:''}</dd></dl></div>
    <div><h3>RELATED VARIATIONS</h3><div className="variation-list">{(tricks as Trick[]).filter(t=>t.parentId===selected.id).map(t=><button key={t.id} onClick={()=>setSelected(t)}>{t.name}<ArrowUpRight size={13}/></button>)}{!(tricks as Trick[]).some(t=>t.parentId===selected.id)&&<span className="muted">No generated stance labels for this entry.</span>}</div></div>
   </div>
   <div className="detail-sources"><h3>SOURCE REFERENCES</h3><div>{selected.sources.map(id=>{const s=(sources as any[]).find(x=>x.id===id);return s?<a key={id} href={s.url} target="_blank" rel="noreferrer">{s.title}<ExternalLink size={12}/></a>:null})}</div></div>
  </section></div>}
 </div>
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
