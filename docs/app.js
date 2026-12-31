import {compose, topics, infer, revise, wordCount, optionsFor, printSize} from './engine.js?v=ae44c86a4069';

const $ = id => document.getElementById(id);
const el = (tag,cls='',text='') => {
  const x=document.createElement(tag);
  if(cls) x.className=cls;
  if(text) x.textContent=text;
  return x;
};
const paths={
  bookmark:'M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z',
  help:'M21.6 12a9.6 9.6 0 1 1-19.2 0 9.6 9.6 0 1 1 19.2 0M9.4 9a2.7 2.7 0 1 1 4.4 2.1c-1.4 1-1.8 1.3-1.8 2.6M12 17h.01',
  again:'M6 4v5H1M5.9 9a8 8 0 1 1-1 6',
  image:'M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 17l5-5 4 4 5-7 4 5M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
  tune:'M3 7h4m5 0h9M3 17h9m5 0h4M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M17 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
  down:'M6 9l6 6 6-6',forward:'M3 12h17m-6-6 6 6-6 6',shuffle:'M3 6h2c7 0 7 12 14 12h2m-3-3 3 3-3 3M3 18h2c2 0 3-1 4-2.4M14 8c1-1.5 2-2 5-2h2m-3-3 3 3-3 3',
  copy:'M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1',
  undo:'M8 4 3 9l5 5M3 9h11a6 6 0 0 1 0 12h-4',
  download:'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
  pen:'m4 16 12-12q2-2 4 0t0 4L8 20l-5 1Zm10-10 4 4',
  reply:'M4 12c0-4 3-8 8-8a8 8 0 1 1-7.5 11M1 9l3 3 3-3',
  lock:'M7 10V8a5 5 0 1 1 10 0v2m-11 0h12a1 1 0 0 1 1 1v9H5v-9a1 1 0 0 1 1-1Zm6 4v2',
  external:'M6 18 18 6M7 6h11v11',close:'M6 6l12 12M6 18 18 6',
  take:'M19 6 6 19M6 8v11h11',tick:'M4 13l5 5L20 6',plus:'M12 5v14M5 12h14',
  site:'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM3 9h18M6 6.5h.1m2.5 0h.1M9 9v11',
  paper:'M6 2h8l5 5v14H5V2ZM14 2v6h5M8 12h8M8 16h6',
  study:'m2 9 10-5 10 5-10 5ZM6 11v6q6 5 12 0v-6m4-2v8',
  message:'M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9l-6 4v-4H3V6a2 2 0 0 1 2-2ZM7 9h10M7 13h6',
  motion:'M4 17c9-1 5-11 16-11m-4-3 4 3-3 4M4 12c4 0 4-8 8-8m-3 16c6 0 4-7 11-7',
  mark:'M12 2 5 13l3 8h8l3-8ZM12 2v8M8 17h8M13.5 12a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
  film:'M4 5h10v14H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM14 10l7-4v12l-7-4',
  trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7',
  box:'m12 2 9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5m-9 5v10M8 5l9 5'
};
function icon(key){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.classList.add('ic');
  const p=document.createElementNS(svg.namespaceURI,'path');p.setAttribute('d',paths[key]);svg.append(p);return svg;
}
for(const e of document.querySelectorAll('[data-icon]'))e.prepend(icon(e.dataset.icon));
const samples=[
  ['site','Eine Website für meine Bäckerei. Edel, aber nicht so 08/15.'],
  ['image','Die Mütze auf dem Foto sieht aufgeklebt aus.'],
  ['paper','Prüf, ob mein PDF so in die Druckerei kann.'],
  ['message','Schreib mir eine Offerte für einen kleinen Onlineshop.'],
  ['motion','Die Biene auf meiner Website ruckelt beim Scrollen.'],
  ['mark','Ich brauche ein Logo für eine Holzwerkstatt.'],
  ['study','Plane zwei Lektionen zum Thema Papier.'],
  ['image','Ein Produktfoto von einer Honigflasche im Morgenlicht.'],
  ['film','Ein kurzer Film mit einer Fahrt über geprägtes Papier.'],
  ['paper','Mach aus unserer Preisliste eine lesbare Menükarte.'],
  ['box','Mach eine 3D-Verpackung, die man aufklappen kann.'],
  ['message','Ein freundliches Mail. Uns fehlen noch die Druckdaten.']
];
let start=0;
function showSamples(){
  $('example-list').replaceChildren(...samples.slice(start,start+4).map(([ic,copy])=>{
    const b=el('button','sample');b.type='button';b.append(icon(ic),el('span','',copy),icon('take'));
    b.addEventListener('click',()=>replaceInput(copy));return b;
  }));
}
showSamples();
$('mix').onclick=()=>{start=(start+4)%samples.length;showSamples();$('live').textContent='Vier weitere Beispiele, beginnend mit '+samples[start][1]};
Object.entries(topics).sort((a,b)=>a[1].localeCompare(b[1],'de-CH')).forEach(([key,label])=>{
  $('topic').append(new Option(label,key));
});
const labels={source:'satz',keep:'keep',context:'context',feedback:'feedback'};
const onSmall=()=>matchMedia('(max-width: 900px)').matches;
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let brief=false,images=[],last='',options=[],override='',undo=[],storeId='',lastSource='',edited=false,mode='main',pending=null;
let copying=0;
const selectedImages=()=>images.map(({width,height})=>({width,height}));
const fields=()=>Object.fromEntries(Object.entries(labels).map(([k,id])=>[k,$(id).value]));
function data(){return {...fields(),brief,topic:override,keep:$('keep').value,options:[...options],images:selectedImages(),literal:$('literal').checked}}
const fingerprint=()=>JSON.stringify({...data(),feedback:null});
const output=$('prompt');
function mark(text=''){$('copy-state').textContent=text}
function countWords(){
  const number=wordCount(output.value);
  $('words').textContent=number+' '+(number===1?'Wort':'Wörter');
  const empty=!number;
  for(const k of ['save','copy','download','revise'])$(k).disabled=empty||!$('stale').hidden;
}
function fit(){
  if($('result').hidden)return;
  const prev=output.scrollTop;
  output.style.height='auto';output.style.height=(output.scrollHeight+4)+'px';output.scrollTop=prev;
}
addEventListener('resize',fit);
document.fonts.ready.then(fit);
function markDirty(){
  $('count').textContent=new Intl.NumberFormat('de-CH').format($('satz').value.length)+' / 6’000';
  $('clear').hidden=!($('satz').value || images.length || $('context').value || $('keep').value || !$('result').hidden);
  $('error').textContent='';
  if($('result').hidden)return;
  const stale=last!==fingerprint();
  $('stale').hidden=!stale;
  output.readOnly=stale;
  $('topic').disabled=stale;
  $('options').disabled=stale;
  $('edit').disabled=stale;
  $('restore').disabled=stale;
  countWords();
  if(stale){mark();$('copy').replaceChildren(icon('copy'),'Kopieren')}
}


function decision(title,msg,label,done){
  $('dec-title').textContent=title;$('dec-text').textContent=msg;$('proceed').textContent=label;
  pending=done;$('decision').showModal();
}
$('proceed').onclick=()=>{const task=pending;pending=null;$('decision').close();task?.()};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$('explain-open').onclick=()=>{$('explain').showModal();$('explain').scrollTop=0};
$('privacy').onclick=()=>{$('explain').showModal();$('data-title').scrollIntoView({block:'start'});$('data-title').focus()};
function setShort(x){
  brief=x;
  $('brief').setAttribute('aria-pressed',String(x));
  $('full').setAttribute('aria-pressed',String(!x));
}
function showChoices(k){
  const available=optionsFor(k,[$('satz').value,$('keep').value].filter(Boolean).join('. '));
  $('options').hidden=mode!=='main'||!available.length;
  $('choices').replaceChildren(...available.map(item=>{
    const b=el('button');b.type='button';const yes=options.includes(item.label);
    b.setAttribute('aria-pressed',String(yes));b.append(icon(yes?'tick':'plus'),item.label);
    b.addEventListener('click',()=>{
      const next=options.filter(x=>x!==item.label);
      if(!yes)next.push(item.label);
      remember();
      const old=output.value;
      const baseline=compose(data()).text;
      options=next;
      if(edited||old!==baseline){
        if(!yes && !old.includes(item.plain))output.value=old.trimEnd()+'\n\n'+item.plain;
        if(yes && old.includes(item.plain))output.value=old.replace(item.plain,'').replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim();
        if(yes && !old.includes(item.plain))mark('Deine eigene Formulierung bleibt stehen.');
        showOutput(k,output.value,{focus:false,manual:true,notice:$('copy-state').textContent.includes('Formulierung')?$('copy-state').textContent:''});
      }else generate(false);
      const i=available.indexOf(item);
      $('choices').children[i]?.focus({preventScroll:true});
    });
    return b;
  }));
}
function remember(){
  if($('result').hidden || !$('stale').hidden)return;
  undo.push({text:output.value,topic:override,edited,mode,brief,options:[...options],feedback:$('feedback').value});
  if(undo.length>10)undo.shift();
}
function showOutput(kind,text,{focus=true,manual=false,notice=''}={}){
  $('samples').hidden=true;$('result').hidden=false;
  output.value=text;edited=manual;
  $('topic').value=kind;
  $('result-title').textContent=mode==='revision'?'Korrektur':'Dein Prompt';
  $('selector').hidden=mode==='revision';
  $('feedback').value=mode==='revision'?'':$('feedback').value;
  $('follow').open=false;$('fix-state').textContent='';
  $('file-notice').hidden=!images.length;
  $('restore').hidden=!undo.length;
  $('save').setAttribute('aria-pressed','false');
  $('copy').replaceChildren(icon('copy'),'Kopieren');clearTimeout(copying);
  showChoices(kind);last=fingerprint();lastSource=$('satz').value;
  mark(notice);markDirty();
  requestAnimationFrame(()=>{
    fit();output.scrollTop=0;
    if(focus){
      if(onSmall() || $('result-top').getBoundingClientRect().top<0)$('result-top').scrollIntoView({block:'start',behavior:reduced()?'instant':'smooth'});
      $('result-title').focus({preventScroll:true});
      $('live').textContent=topics[kind]+'. Dein Prompt ist bereit. '+$('words').textContent+'.';
    }
  });
}
function generate(focus=true){
  const response=compose(data());
  if(!response.text){$('error').textContent='Schreib zuerst, was du erreichen möchtest.';$('satz').focus();return}
  mode='main';
  showOutput(response.kind,response.text,{focus});
}
function guardChange(fn){
  if((edited||mode==='revision')&&!$('result').hidden){
    decision('Prompt neu erstellen?', 'Die neue Fassung ersetzt den bearbeiteten Prompt. Speichere ihn vorher, wenn du beide behalten möchtest.','Neu erstellen',fn);
  }else fn();
}
function submit(){
  if(!$('satz').value.trim()){$('error').textContent='Schreib zuerst, was du erreichen möchtest.';$('satz').focus();return}
  if($('make').disabled)return;
  guardChange(()=>{
    if(lastSource!==$('satz').value){
      options=[];override='';storeId='';$('feedback').value='';
    }
    undo=[];generate();
  });
}
$('form').addEventListener('submit',e=>{e.preventDefault();submit()});
$('refresh').onclick=submit;
$('topic').onchange=()=>{
  const next=$('topic').value;
  $('topic').value=override||infer($('satz').value);
  guardChange(()=>{remember();options=[];override=next;generate(false)});
};
for(const [id,value] of [['brief',true],['full',false]]) $(id).onclick=()=>{
  if(brief===value)return;
  if($('result').hidden||!$('stale').hidden){setShort(value);markDirty();return}
  guardChange(()=>{remember();setShort(value);generate(onSmall())});
};
for(const id of ['satz','keep','context','literal'])$(id).addEventListener('input',markDirty);
$('form').addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key==='Enter'&&!e.isComposing){e.preventDefault();submit()}});
output.addEventListener('input',()=>{edited=true;mark();countWords();fit();$('save').setAttribute('aria-pressed','false')});
$('edit').onclick=()=>{output.focus();output.setSelectionRange(0,0);output.scrollTop=0};
$('revise').onclick=()=>{
  if(!$('feedback').value.trim()){$('fix-state').textContent='Beschreibe kurz, was du ändern möchtest.';$('feedback').focus();return}
  const text=revise({...data(),previous:output.value});
  if(!text)return;
  remember();mode='revision';showOutput(override||infer($('satz').value),text);
};
$('restore').onclick=()=>{
  const prev=undo.pop();if(!prev)return;
  mode=prev.mode;options=prev.options;override=prev.topic;setShort(prev.brief);$('feedback').value=prev.feedback;
  showOutput(override||infer($('satz').value),prev.text,{focus:true,manual:prev.edited,notice:'Vorherige Fassung wiederhergestellt.'})
};
function reset(){
  for(const id of Object.values(labels))$(id).value='';
  $('literal').checked=false;$('details').open=false;$('follow').open=false;
  $('samples').hidden=false;$('result').hidden=true;$('stale').hidden=true;
  output.value='';edited=false;undo=[];options=[];mode='main';storeId='';last=lastSource=override='';
  releaseAll();showImages();setShort(false);markDirty();
}
function replaceInput(text){
  const run=()=>{reset();$('satz').value=text;markDirty();generate()};
  if($('satz').value.trim()||images.length||$('keep').value||$('context').value)
    decision('Beispiel einsetzen?','Das Beispiel ersetzt deinen aktuellen Entwurf samt Bildauswahl.','Einsetzen',run);
  else run();
}
$('clear').onclick=()=>{
  const run=()=>{reset();$('satz').focus()};
  if(edited||images.length||$('satz').value.trim())decision('Neu beginnen?','Der aktuelle Entwurf wird zurückgesetzt. Gespeicherte Texte bleiben erhalten.','Neu beginnen',run);
  else run();
};
$('copy').onclick=async()=>{
  if(!output.value.trim()||!$('stale').hidden)return;
  const text=output.value;
  let okay=false;
  try{await navigator.clipboard.writeText(text);okay=true}catch{
    output.focus();output.select();output.setSelectionRange(0,output.value.length);
    try{okay=Boolean(document.execCommand('copy'))}catch{}
  }
  if(output.value!==text || !$('stale').hidden)return;
  if(!okay){mark('Der Text ist markiert. Wähle jetzt «Kopieren».');return}
  $('copy').replaceChildren(icon('tick'),'Kopiert');$('live').textContent='Prompt kopiert.';
  mark(images.length?'Kopiert. Lege die Bilder bei deiner KI separat dazu.':'');
  clearTimeout(copying);copying=setTimeout(()=>$('copy').replaceChildren(icon('copy'),'Kopieren'),2100);
};
$('download').onclick=()=>{
  const a=el('a');const url=URL.createObjectURL(new Blob([output.value+'\n'],{type:'text/plain;charset=utf-8'}));
  a.href=url;a.download='Better-Prompt.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);
};


// Es wird ausschliesslich nach einem bewussten Klick lokal gespeichert.
const storeKey='better-prompt-web.saved.v1';
function readStore(){
  const raw=localStorage.getItem(storeKey);
  if(!raw)return [];
  const list=JSON.parse(raw);
  if(!Array.isArray(list)||!list.every(x=>x && typeof x.id==='string' && typeof x.text==='string' && typeof x.source==='string'))throw Error('Datenformat');
  return list;
}
function drawLibrary(){
  let saved;
  try{saved=readStore()}catch{$('entries').replaceChildren(el('p','','Der Browserspeicher ist nicht verfügbar. Du kannst Prompts als Textdateien sichern.'));return}
  const stack=$('entries');stack.replaceChildren();
  if(!saved.length){stack.append(el('p','','Tippe beim fertigen Prompt auf das Lesezeichen, um ihn hier abzulegen.'));return}
  for(const item of saved){
    const entry=el('div','entry');
    const b=el('button','',item.source.slice(0,112)+(item.source.length>112?'…':''));b.type='button';
    b.append(el('small','',new Date(item.time||0).toLocaleDateString('de-CH')+' · '+wordCount(item.text)+' Wörter'+(item.mode==='revision'?' · Korrektur':'')));
    const load=()=>{
      reset();setShort(Boolean(item.brief));
      $('satz').value=item.source;$('keep').value=item.keep||'';$('context').value=item.context||'';$('literal').checked=Boolean(item.literal);
      options=Array.isArray(item.options)?item.options:[];override=Object.hasOwn(topics,item.topic)?item.topic:'';
      mode=item.mode==='revision'?'revision':'main';storeId=item.id;
      showOutput(override||infer(item.source),item.text,{manual:true,notice:item.withPhoto?'Der Text wurde gespeichert. Die Bilddateien musst du bei Bedarf erneut auswählen.':''});
      $('save').setAttribute('aria-pressed','true');
    };
    b.onclick=()=>{$('saved').close();if($('satz').value||images.length||$('keep').value||$('context').value)decision('Gespeicherten Prompt öffnen?','Der gespeicherte Text ersetzt deinen aktuellen Entwurf.','Öffnen',load);else load()};
    const remove=el('button','bare');remove.append(icon('trash'));remove.setAttribute('aria-label','Gespeicherten Prompt entfernen');
    remove.onclick=()=>decision('Gespeicherten Text entfernen?', 'Dieser Prompt wird aus der Merkliste dieses Browsers entfernt.','Entfernen',()=>{
      try{localStorage.setItem(storeKey,JSON.stringify(readStore().filter(x=>x.id!==item.id)));if(storeId===item.id){storeId='';$('save').setAttribute('aria-pressed','false')}drawLibrary()}
      catch{stack.prepend(el('p','','Der gespeicherte Text konnte nicht entfernt werden.'))}
    });
    entry.append(b,remove);stack.append(entry);
  }
}
$('saved-open').onclick=()=>{drawLibrary();$('saved').showModal()};
$('save').onclick=()=>{
  try{
    const saved=readStore();
    const same=saved.find(x=>x.text===output.value && x.source===$('satz').value);
    if(!same){
      const time=Date.now(),id=crypto.randomUUID?.()||String(time);
      const {source,brief,keep,context,literal,topic,options}=data();
      saved.unshift({id,source,brief,keep,context,literal,topic,options,mode,time,withPhoto:!!images.length,text:output.value});
      localStorage.setItem(storeKey,JSON.stringify(saved));
      storeId=id;
    }else storeId=same.id;
    $('save').setAttribute('aria-pressed','true');
    mark(same?'Dieser Prompt ist bereits gespeichert.':'Text in diesem Browser gespeichert.');
  }catch{mark('Speichern ist hier nicht möglich. Sichere den Prompt über «Als Textdatei».')}
};

// Die Vorschau nutzt kurzlebige lokale Blob-Adressen. Es gibt keinen Upload.
let revision=0;
function releaseAll(){
  revision++;for(const im of images)URL.revokeObjectURL(im.url);images=[];
  $('make').disabled=false;$('file-btn').disabled=false;
}
function moveSplit(){
  const pct=Number($('scrub').value);
  $('before').style.clipPath='inset(0 '+(100-pct)+'% 0 0)';$('divider').style.left=pct+'%';
  $('scrub').setAttribute('aria-valuetext',pct+' Prozent Vorlage');
}
$('scrub').oninput=moveSplit;
function showImages(note=''){
  const thumbs=$('thumbs');thumbs.replaceChildren();thumbs.hidden=!images.length;
  images.forEach(({url,width,height},i)=>{
    const area=el('div','thumb'),image=el('img'),label=el('p','',i?'Ergebnis':'Vorlage');
    image.alt='';image.src=url;
    label.append(el('span','',width+' × '+height+' px'));
    const remove=el('button','bare');remove.type='button';remove.append(icon('close'));
    remove.setAttribute('aria-label',(i?'Ergebnis':'Vorlage')+' entfernen');
    remove.onclick=()=>{
      const [im]=images.splice(i,1);URL.revokeObjectURL(im.url);showImages();$('file-btn').focus();
    };
    area.append(image,label,remove);thumbs.append(area);
  });
  $('file-btn').hidden=images.length>=2;
  $('file-btn').replaceChildren(icon('image'), images.length?'Ergebnis hinzufügen':'Bild hinzufügen');
  $('compare').hidden=images.length!==2;
  if(images.length===2){
    const [a,b]=images;$('before').src=a.url;$('after').src=b.url;$('scrub').value=50;moveSplit();
    $('diff').textContent=a.width*b.height!==b.width*a.height?'Die Seitenverhältnisse unterscheiden sich. Die Bilder sind mittig ausgerichtet.':'Ziehe den Regler, um dieselbe Stelle zu vergleichen.';
  }else{ $('before').removeAttribute('src');$('after').removeAttribute('src') }
  const sizes=images.length===1 ? 'Bei 300 ppi etwa '+printSize(images[0].width,images[0].height).join(' × ')+' mm ohne Beschnitt. Die App erfasst nur die Bildmasse.' : '';
  $('file-state').textContent=[note,sizes].filter(Boolean).join(' ');
  markDirty();
}
async function addFiles(list){
  if($('file-btn').disabled||!list.length)return;
  const stage=++revision;
  $('make').disabled=true;$('file-btn').disabled=true;$('file-state').textContent='Bild wird lokal geöffnet …';
  let notice='';
  try{
    for(const file of list){
      if(images.length>=2){notice='Zwei Bilder sind das Maximum.';break}
      if(!/^image\/(?:png|jpeg|avif|webp|hei[cf])$/i.test(file.type)){notice='Wähle ein Foto als JPEG, PNG, WebP oder AVIF.';continue}
      if(file.size>24*1024*1024){notice='Bitte wähle eine Datei unter 24 MB.';continue}
      const url=URL.createObjectURL(file);const img=new Image();
      try{
        img.src=url;await img.decode();
        if(stage!==revision){URL.revokeObjectURL(url);return}
        if(!img.naturalWidth||!img.naturalHeight)throw Error('Keine Bildmasse');
        images.push({url,width:img.naturalWidth,height:img.naturalHeight});
      }catch{URL.revokeObjectURL(url);notice='Dieses Bild lässt sich hier nicht öffnen. Probiere JPEG oder PNG.'}
    }
  }finally{
    if(stage===revision){$('make').disabled=false;$('file-btn').disabled=false;showImages(notice)}
  }
}
$('file-btn').onclick=()=>$('files').click();
$('files').onchange=e=>{const queue=Array.from(e.target.files);e.target.value='';addFiles(queue)};
$('satz').onpaste=e=>{
  const files=Array.from(e.clipboardData?.files||[]);
  if(files.length){e.preventDefault();addFiles(files)}
};
const box=$('input-box');
box.ondragover=e=>{if(e.dataTransfer.types.includes('Files')){e.preventDefault();box.classList.add('drag')}};
box.ondragleave=()=>box.classList.remove('drag');
box.ondrop=e=>{
  box.classList.remove('drag');
  if(e.dataTransfer.files.length){e.preventDefault();addFiles(Array.from(e.dataTransfer.files))}
};
markDirty();
