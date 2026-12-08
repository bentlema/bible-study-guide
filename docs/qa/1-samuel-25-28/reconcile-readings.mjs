import fs from 'node:fs';
import crypto from 'node:crypto';
import { createResolver } from '/workspace/scratch/784ed9ac58d5/review/source/scripts/scripture.mjs';
const base='/workspace/scratch/784ed9ac58d5', out=base+'/evidence/review';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const data=JSON.parse(fs.readFileSync(base+'/review/assets/kjv-data.js','utf8').match(/^\s*window\.KJV_DATA\s*=\s*([\s\S]*?)\s*;?\s*$/)[1]);
const resolve=createResolver(data), key=v=>`${v.book} ${v.c}:${v.v}`;
const researchBytes=fs.readFileSync(base+'/author/source/data/research-1-samuel-25-28.json');
const meta=JSON.parse(researchBytes)[0].source_metadata;
const reads={reviewer:new Map(),author:new Map()}, captures={reviewer:[],author:[]};
for(const [role,dir,field] of [['reviewer',out,'references'],['author',base+'/evidence/author','readings']]) {
  for(const name of fs.readdirSync(dir).filter(n=>n.endsWith('.json')).sort()) {
    const bytes=fs.readFileSync(dir+'/'+name); let d; try { d=JSON.parse(bytes); } catch { continue; }
    if(!Array.isArray(d[field]) || !d[field].some(p=>Array.isArray(p.verses))) continue;
    const ranges=d[field].filter(p=>Array.isArray(p.verses));
    for(const p of ranges) for(const v of p.verses) {
      const actual=resolve(key(v));
      if(actual.length!==1 || actual[0].text!==v.text) throw new Error('Capture text differs from supplied resolver: '+name+' '+key(v));
      reads[role].set(key(v),v.text);
    }
    captures[role].push({path:role==='reviewer'?name:'../author/'+name,sha256:sha(bytes),bytes:bytes.length,references:ranges.map(p=>p.reference),verse_instances:ranges.reduce((n,p)=>n+p.verses.length,0)});
  }
}
const assigned=resolve(meta.range_read).map(key);
const supporting=new Set(meta.cross_reference_ranges_read.flatMap(r=>resolve(r).map(key)));
const declared=new Set([...assigned,...supporting]);
const ranges=meta.locators.map(reference=>{
  const verses=resolve(reference).map(key);
  return {reference,verses:verses.length,missing_reviewer:verses.filter(v=>!reads.reviewer.has(v)),missing_author:verses.filter(v=>!reads.author.has(v))};
});
const missing=ranges.filter(r=>r.missing_author.length||r.missing_reviewer.length);
const rec={status:missing.length?'FAIL':'PASS',reviewer:'/root/content_review',date:'2026-12-08',timezone:'America/Boise',method:'Mechanical reconciliation of the final source locator list to independently invoked resolver outputs that were actually read in full; this comparison is supplemental to actual passage and content review.',research_sha256:sha(researchBytes),assigned_verses:assigned.length,declared_supporting_ranges:meta.cross_reference_ranges_read.length,declared_supporting_unique_verses:supporting.size,assigned_plus_declared_supporting_unique_verses:declared.size,author_actual_capture_unique_verses:reads.author.size,reviewer_actual_capture_unique_verses:reads.reviewer.size,reviewer_additional_context:[...reads.reviewer.keys()].filter(v=>!declared.has(v)),missing_declared_verses:missing,author_capture_text_exact_resolver:true,reviewer_capture_text_exact_resolver:true,declared_ranges:ranges,reading_captures:captures,psalm_heading_scope:'Psalm 56:1 contains the supplied heading and was actually read with the complete chapter; no exact composition date is inferred.'};
if(assigned.length!==106||supporting.size!==350||declared.size!==456||reads.author.size!==456||reads.reviewer.size!==457||missing.length) throw new Error('Unexpected reading count or uncovered declared range');
fs.writeFileSync(out+'/declared-reading-reconciliation.json',JSON.stringify(rec,null,2)+'\n');
const idx={reviewer:'/root/content_review',state:'All listed capture verses actually read from tool outputs; every final assigned and declared supporting locator reconciled independently with zero omissions.',captures:captures.reviewer,unique_verses:reads.reviewer.size,verse_instances:captures.reviewer.reduce((n,c)=>n+c.verse_instances,0),range_calls:captures.reviewer.reduce((n,c)=>n+c.references.length,0),declared_supporting_ranges:68,assigned_verses:106,declared_supporting_unique_verses:350,assigned_and_declared_supporting_unique_verses:456,additional_context:['2 Samuel 2:11'],reconciliation_record:'declared-reading-reconciliation.json'};
fs.writeFileSync(out+'/scripture-reading-index.json',JSON.stringify(idx,null,2)+'\n');
console.log(JSON.stringify({status:rec.status,assigned:assigned.length,supporting:supporting.size,declared:declared.size,author:reads.author.size,reviewer:reads.reviewer.size,reviewer_range_calls:idx.range_calls,reviewer_verse_instances:idx.verse_instances,reviewer_additional_context:rec.reviewer_additional_context}));
