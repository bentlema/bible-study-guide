/* Offline reader and guide controls. No network requests or third-party code. */
(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const D=window.KJV_DATA,G=window.GUIDE_DATA;if(!D||!G)return;
const names=[...D.books].sort((a,b)=>b.length-a.length);const namesRe=names.map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
function resolve(reference){
 let str=String(reference).trim().replace(/[–—−]/g,'-').replace(/\bPsalm\b/gi,'Psalms').replace(/\bSong of Songs\b/gi,'Song of Solomon');
 let book='',chapter=null,verseMode=false,out=[];
 for(const chunk of str.split(';')){
  let part=chunk.trim();const m=part.match(new RegExp('^('+namesRe+')\\s+','i'));
  if(m){book=D.books.find(b=>b.toLowerCase()===m[1].toLowerCase());part=part.slice(m[0].length);chapter=null;verseMode=false;}
  if(!book)throw Error('Use a full book name and chapter, such as Genesis 49.');
  for(const frag of part.split(',')){
   const t=frag.trim().match(/^(\d+)(?::(\d+))?(?:\s*-\s*(\d+)(?::(\d+))?)?$/);
   if(!t)throw Error('Reference format not recognized: '+frag.trim());
   let sc,ec,sv,ev;
   if(t[2]){sc=+t[1];sv=+t[2];ec=t[4]?+t[3]:sc;ev=t[4]?+t[4]:(t[3]?+t[3]:sv);chapter=ec;verseMode=true;}
   else if((verseMode&&chapter!==null)||(D.chapters[D.books.indexOf(book)]===1&&(+t[1]>1||t[3]||part.includes(',')))){sc=ec=chapter||1;sv=+t[1];ev=t[3]?+t[3]:sv;verseMode=true;chapter=sc;}
   else{sc=+t[1];ec=t[3]?+t[3]:sc;sv=1;ev=null;chapter=sc;verseMode=false;}
   if(sc>ec||ec-sc>150)throw Error('Check the chapter range.');
   for(let c=sc;c<=ec;c++){
    const verses=D.verses[book]?.[c];if(!verses)throw Error('Chapter not found: '+book+' '+c);
    const start=c===sc?sv:1;const end=c===ec&&ev!==null?ev:Object.keys(verses).length;
    if(start>end||!verses[start]||!verses[end])throw Error('Verse range not found: '+book+' '+c+':'+start+'-'+end);
    for(let v=start;v<=end;v++)out.push({book,c,v,text:verses[v]});
   }
  }
 }
 const seen=new Set();return out.filter(r=>{let k=r.book+':'+r.c+':'+r.v;if(seen.has(k))return false;seen.add(k);return true;});
}
function renderVerses(ref){const a=resolve(ref);let last='',h='';for(const r of a){let k=r.book+' '+r.c;if(k!==last){h+='<div class="reference-heading">'+esc(k)+'</div>';last=k;}h+='<div class="reference-line"><sup>'+r.v+'</sup>'+esc(r.text).replace(/\[([^\]]+)\]/g,'<em>$1</em>')+'</div>';}return h;}
function showRef(ref,modal=true){try{const h=renderVerses(ref);if(modal){$('#verse-dialog-title').textContent=ref;$('#verse-dialog-body').innerHTML=h;$('#verse-dialog').showModal();$('#verse-dialog').scrollTop=0;}else{$('#reference-result').innerHTML=h;$('#reference-input').value=ref;}}catch(e){const h='<p class="error-note">'+esc(e.message)+'</p>';if(modal){$('#verse-dialog-title').textContent=ref;$('#verse-dialog-body').innerHTML=h;$('#verse-dialog').showModal();}else $('#reference-result').innerHTML=h;}}
document.addEventListener('click',e=>{const a=e.target.closest('[data-ref]');if(a){e.preventDefault();showRef(a.dataset.ref);}});
$('.dialog-close').addEventListener('click',()=>$('#verse-dialog').close());
$('#verse-dialog').addEventListener('click',e=>{if(e.target===$('#verse-dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();}});
$('#reference-form').addEventListener('submit',e=>{e.preventDefault();showRef($('#reference-input').value,false);});
function chapterOptions(){const b=$('#bible-book').value,n=D.chapters[D.books.indexOf(b)];$('#bible-chapter').innerHTML=Array.from({length:n},(_,i)=>'<option>'+(i+1)+'</option>').join('');}
$('#bible-book').addEventListener('change',chapterOptions);chapterOptions();
$('#read-chapter').addEventListener('click',()=>showRef($('#bible-book').value+' '+$('#bible-chapter').value,false));
$('#book-search').addEventListener('input',e=>{$$('#book-nav a').forEach(a=>a.hidden=!a.dataset.name.includes(e.target.value.trim().toLowerCase()));});
const entries=$$('.prophecy-entry');function filterRegister(){const b=$('#register-book').value,q=$('#register-search').value.trim().toLowerCase();let count=0;for(const e of entries){const good=(!b||e.dataset.book===b)&&(!q||e.dataset.search.includes(q));e.hidden=!good;if(good)count++;}$$('.register-group').forEach(g=>g.hidden=![...g.querySelectorAll('.prophecy-entry')].some(e=>!e.hidden));$('#register-count').textContent=count+' of '+entries.length+' entries';}
$('#register-book').addEventListener('change',filterRegister);$('#register-search').addEventListener('input',filterRegister);$('#register-clear').addEventListener('click',()=>{$('#register-book').value='';$('#register-search').value='';filterRegister();});
const storeKey='bible-study-guide-reading-v1';let progress={};try{progress=JSON.parse(localStorage.getItem(storeKey)||'{}');}catch{}
function updateProgress(){let n=0;$$('.read-check').forEach(c=>{c.checked=!!progress[c.dataset.book];if(c.checked)n++;});$('#progress-label').textContent=n+' of 66 read';try{localStorage.setItem(storeKey,JSON.stringify(progress));}catch{}}
$$('.read-check').forEach(c=>c.addEventListener('change',()=>{progress[c.dataset.book]=c.checked;updateProgress();}));updateProgress();
$('#export-progress').addEventListener('click',()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({title:'Bible Study Guide reading progress',version:1,read:progress},null,2)],{type:'application/json'}));a.download='Bible-Study-Guide-Reading-Progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);});
$('#import-progress').addEventListener('change',async e=>{try{const f=e.target.files[0];if(!f)return;const d=JSON.parse(await f.text());if(!d.read||typeof d.read!=='object')throw Error('This file does not contain reading progress.');progress=Object.fromEntries(D.books.map(b=>[b,d.read[b]===true]));updateProgress();}catch(err){$('#progress-label').textContent=err.message;}e.target.value='';});
// Convert explicit, full-book references in prose to local reference links.
const re=new RegExp('\\b('+namesRe+'|Psalm|Song of Songs)\\s+\\d+(?::\\d+)?(?:[–-]\\d+(?::\\d+)?)?','g');
const walker=document.createTreeWalker($('#main'),NodeFilter.SHOW_TEXT,{acceptNode(n){return n.parentElement.closest('a,button,script,style,code,pre,select,option,h1,h2,h3,h4,.book-kicker,.verse-no,.reference-reader')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}});
const texts=[];while(walker.nextNode())texts.push(walker.currentNode);
for(const n of texts){const s=n.nodeValue;re.lastIndex=0;if(!re.test(s))continue;re.lastIndex=0;let last=0,frag=document.createDocumentFragment();for(const m of s.matchAll(re)){frag.append(document.createTextNode(s.slice(last,m.index)));const a=document.createElement('a');a.href='#scripture';a.className='ref-link';a.dataset.ref=m[0];a.textContent=m[0];frag.append(a);last=m.index+m[0].length;}frag.append(document.createTextNode(s.slice(last)));n.replaceWith(frag);}
window.GUIDE_API={resolve,renderVerses,showRef,filterRegister};
})();
