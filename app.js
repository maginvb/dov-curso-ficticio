
/* Adaptado de https://github.com/Selleo/mentingo/blob/7aa00136f746736f178df35ac4d3f34e68a40138/packages/shared/src/utils/videoCoverage.ts
MIT License

Copyright (c) 2024 Selleo

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE. */




const isVideoCoverageRange = (value) =>
  Array.isArray(value) &&
  value.length === 2 &&
  Number.isFinite(value[0]) &&
  Number.isFinite(value[1]) &&
  value[1] > value[0];

const parseVideoCoverageRanges = (
  value,
) => {
  if (Array.isArray(value)) {
    return value.filter(isVideoCoverageRange);
  }

  if (!value) return [];

  try {
    const parsedValue = JSON.parse(value);
    return Array.isArray(parsedValue) ? parsedValue.filter(isVideoCoverageRange) : [];
  } catch {
    return [];
  }
};

const mergeVideoCoverageRanges = (
  ranges,
) => {
  const sortedRanges = ranges
    .filter(isVideoCoverageRange)
    .map(([start, end]) => [Math.max(0, start), Math.max(0, end)])
    .filter(isVideoCoverageRange)
    .sort(([startA, endA], [startB, endB]) => {
      if (startA !== startB) return startA - startB;
      return endA - endB;
    });

  const mergedRanges = [];

  for (const [start, end] of sortedRanges) {
    const previous = mergedRanges.at(-1);

    if (!previous || start > previous[1]) {
      mergedRanges.push([start, end]);
      continue;
    }

    mergedRanges[mergedRanges.length - 1] = [previous[0], Math.max(previous[1], end)];
  }

  return mergedRanges;
};

const countVideoCoverageRangeUnits = (ranges) =>
  ranges.reduce((total, [start, end]) => total + Math.max(0, end - start), 0);


const $=id=>document.getElementById(id)
const main=document.querySelector('main')
const videoPlayer=$('vid')
const dialogBox=$('modal')
const paths={menu:'M3 5h18M3 12h18M3 19h18',edit:'M15 5l4 4M4 16L17 3l4 4L8 20l-5 1z',play:'M6 3l14 9-14 9z',up:'M12 16V3M6 9l6-6 6 6M3 15v5h18v-5',plus:'M4 12h16M12 4v16',x:'M5 5l14 14M19 5L5 19',list:'M3 6h1M3 12h1M3 18h1M8 6h13M8 12h13M8 18h13',down:'M6 9l6 6 6-6',book:'M4 3h16v18H4zM8 3v18M11 8h6M11 12h5',check:'M3 13l6 6L21 5',quiz:'M5 4h14v17H5zM9 2h6v4H9zM8 13l3 3 5-6',folder:'M2 5h7l3 3h10v12H2z',video:'M2 4h20v16H2zM10 9l5 3-5 3z'}
Object.assign(paths,{
 menu:'M3 5h18M3 12h18M3 19h18',x:'M5 5l14 14M5 19L19 5',down:'M5 9l7 7 7-7',right:'M9 5l7 7-7 7',arrow:'M4 12h16m-6-6 6 6-6 6',
 chart:'M4 20V12m7 8V5m7 15V9',help:'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20M9 9a3 3 0 1 1 4.8 2.4Q12 12.5 12 14M12 17h.01',
 home:'M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9',list:'M8 5h13M8 12h13M8 19h13M3 5h.3M3 12h.3M3 19h.3',search:'M10 3a7 7 0 1 0 0 14 7 7 0 1 0 0-14M15 15l6 6',
 bookmark:'M6 3h12v18l-6-4-6 4Z',note:'M5 3h15v18H5ZM9 3v18M3 7h3m-3 5h3m-3 5h3M12 8h5',
 video:'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20M10 8l6 4-6 4Z',play:'M6 4l14 8-14 8Z',pause:'M6 4h3v16H6ZM15 4h3v16h-3Z',
 prev:'M5 4h1v16H5ZM19 5 9 12l10 7Z',next:'M19 4h-1v16h1ZM5 5l10 7-10 7Z',cc:'M2 5h20v14H2ZM10 10a2.7 2.7 0 1 0 0 4M18 10a2.7 2.7 0 1 0 0 4',
 wide:'M2 6h20v12H2Z',full:'M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5',leave:'M9 4v5H4m11-5v5h5M4 15h5v5m6 0v-5h5',
 book:'M2 4q6-2 10 1 4-3 10-1v15q-6-2-10 1-4-3-10-1ZM12 5v15',text:'M3 5h18M3 10h13M3 15h18M3 20h11',
 quiz:'M8 4H5a1 1 0 0 0-1 1v16h16V5a1 1 0 0 0-1-1h-3M8 3h8v4H8ZM8 14l3 3 5-6',
 folder:'M2 6a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v11H2ZM2 10h20',bag:'M3 7h18v13H3ZM8 7V4h8v3M3 11q9 5 18 0M12 12v3',
 seal:'M12 3a7 7 0 1 0 0 14 7 7 0 1 0 0-14ZM8 16l-1 6 5-2 5 2-1-6M9 10l2 2 4-4',
 lock:'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3M12 14v3',tick:'M4 12l5 5 11-11',split:'M3 4h18v16H3ZM12 4v16M6 8h3M15 8h3',
 hoja30:'M6 3h8l4 4v14H6ZM14 3v4h4M9 12h6M9 16h6',downfile:'M5 16v4h14v-4M12 3v12M7 10l5 5 5-5'
})
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>',escapeHtml=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
document.querySelectorAll('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin',icon(e.dataset.i)))
for(let i=0;i<30;i++)$('art').innerHTML+='<path stroke="#003e84" opacity=".13" stroke-width="1.4" d="M-40 '+(175+i*11)+' C260 '+(240+i*15)+' 240 '+(690+i*5)+' 630 '+(480+i*8)+' S880 '+(20+i*12)+' 1100 '+(50+i*8)+'"/>'
let toastTimeout;
function notifyUser(t){
  const note=$('toast')
  const host=dialogBox.open?$('form').querySelector('footer'):$('actions')
  if(host)host.before(note)
  note.textContent=t
  note.scrollIntoView({block:'nearest'})
  clearTimeout(toastTimeout);
  toastTimeout=setTimeout(()=>$('toast').textContent='',4400)}
let course,tab=0,captions='',previousTime=null,ranges=[],timer,queue=Promise.resolve()
const currentLesson=()=>course.items[course.at], done=lesson=>lesson.done,time=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0')

const header=document.querySelector('header'), sidebar=document.querySelector('aside'), content=document.querySelector('section')
const logo='<span class="wordmark"><img src="dov.png" alt="DOV Learning" width="888" height="414"></span>'
const drawer=()=>main.classList.contains('show')
function toggle(open){
  if(innerWidth>850){
    return
  }
  main.classList.toggle('show',open)
  $('support').inert=content.inert=header.inert=open
  $('openList').setAttribute('aria-expanded',String(open))
  if(open){
    sidebar.setAttribute('role','dialog')
    sidebar.setAttribute('aria-modal','true')
    $('closeList').focus()
  }else{
    sidebar.removeAttribute('role')
    sidebar.removeAttribute('aria-modal')
    $('openList').focus({preventScroll:true})
  }
}
$('menu').onclick=()=>toggle(main.classList.contains('closed'))
$('veil').onclick=$('closeList').onclick=()=>toggle(false)
$('openList').onclick=()=>toggle(true)
document.addEventListener('keydown',e=>{
  if(!drawer()||dialogBox.open||$('info').open)return
  if(e.key==='Escape'){e.preventDefault();toggle(false)}
  if(e.key==='Tab'){
    const all=[...sidebar.querySelectorAll('button:not(:disabled),summary')].filter(x=>x.getClientRects().length)
    const first=all[0],last=all.at(-1)
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
})
matchMedia('(max-width:850px)').addEventListener('change',()=>{
  main.classList.remove('show','closed')
  $('support').inert=header.inert=content.inert=false
  sidebar.removeAttribute('role');sidebar.removeAttribute('aria-modal')
  $('openList').setAttribute('aria-expanded','false')
  $('menu').setAttribute('aria-expanded','true')
})
function lessonCount(count,total,completed=false){
  const noun=total===1?'lección':'lecciones'
  const suffix=completed?(total===1?' completada':' completadas'):''
  return count+' de '+total+' '+noun+suffix
}
function side(){
  $('topTitle').textContent=course.name
  const n=course.items.filter(videoReady).length,N=course.items.length,complete=course.items.every(done)
  $('counter').textContent=course.admin?'Vista del instructor':complete?'Curso completado':lessonCount(n,N)+' vistas'
  $('percent').textContent=course.admin?'':Math.floor(100*n/N)+'%'
  $('mob').textContent=course.admin?'':$('percent').textContent
  $('bar').parentElement.hidden=!!course.admin
  $('bar').style.width=Math.floor(100*n/N)+'%'
  const state=course.live?'Publicado · Visible para alumnos':course.pending?'Borrador · Los alumnos ven la última publicación':'Borrador · Solo administración'
  $('publication').hidden=!course.admin
  $('publication').textContent=state
  $('courseEnd').hidden=$('sideEnd').hidden=!!course.admin||!complete
  $('courseEnd').textContent=$('sideEnd').textContent=course.issued?'Ver mi certificado':'Dar mi opinión y obtener certificado'
  $('award').hidden=!!course.admin||complete
  $('previousLesson').disabled=course.at===0
  $('nextLesson').disabled=course.at===N-1
  if(!course.admin){studentSide();return}
  $('add').hidden=!canAdd291()
  const list=$('list')
  const folded=new Set([...list.querySelectorAll('details:not([open])')].map(d=>d.dataset.chapter))
  const focus=list.contains(document.activeElement)?document.activeElement:null
  const focusKey=focus?.dataset.focusKey
  list.replaceChildren()
  let group,chapter
  course.items.forEach((lesson,i)=>{
    if(!group||chapter!==lesson.chapter){
      group=document.createElement('details')
      group.dataset.chapter=String(i)
      group.open=!folded.has(String(i))
      group.innerHTML='<summary data-focus-key="c'+i+'">'+escapeHtml(lesson.chapter)+'<span class="push">'+icon('down')+'</span></summary>'
      list.append(group);chapter=lesson.chapter
    }
    const el=document.createElement('button')
    el.className='lesson'+(i===course.at?' active':'')
    el.dataset.focusKey='l'+i
    if(i===course.at){el.setAttribute('aria-current','step');group.open=true}
    const badges=[lesson.duration?'Video '+time(lesson.duration)+(!course.admin&&lesson.percent>=lesson.watchMin?' ✓':''):'Sin video']
    if(lesson.quiz.length)badges.push((lesson.chapterTest?'Test del capítulo':'Cuestionario')+(!course.admin&&lesson.passed?' ✓':''))
    if(lesson.story)badges.push(lesson.story.waiting?'Simulador en revisión':'Simulador final'+(!course.admin&&lesson.casePassed?' ✓':''))
    const checked=!course.admin&&done(lesson)
    el.innerHTML='<span class="'+(checked?'ok':'')+'">'+icon(checked?'check':'play')+'</span><span>'+
      (checked?'<span class="sr">Completada. </span>':'')+escapeHtml(lesson.name)+'<small>'+badges.join(' · ')+'</small></span>'
    el.onclick=()=>select(i)
    group.append(el)
  })
  if(focusKey)list.querySelector('[data-focus-key="'+focusKey+'"]')?.focus({preventScroll:true})
}



// Aula del alumno. Las condiciones de evaluación se resuelven en el servidor.
const stamp=l=>{
  if(!l.video)return 'Sin video'
  if(videoReady(l))return 'Visto'
  return l.percent?'En curso · '+time(l.pos||0)+' de '+time(l.duration):'Video · '+time(l.duration)
}
function updateStamp(l){
  const el=$('list').querySelector('[data-stamp="'+course.at+'"]')
  if(el)el.textContent=stamp(l)
}
function highlightStep(){
  const k=[2,4].includes(tab)?tab:0
  for(const b of $('list').querySelectorAll('[data-go]')){
    const current=+b.dataset.go===course.at&&+b.dataset.k===k
    b.classList.toggle('active',current)
    if(current)b.setAttribute('aria-current','step')
    else b.removeAttribute('aria-current')
  }

  $('railIndex').setAttribute('aria-pressed',String(tab!==5&&!main.classList.contains('closed')))
}
function visit(i,k=0){
  showClass()
  if(dialogBox.open)dialogBox.close()
  if(drawer())toggle(false)
  if(i!==course.at)select(i)
  if(k===4&&currentLesson().week21&&!course.admin){openWeek21(currentLesson());return}
  if(k!==tab)moveTo(k,k!==0)
  else if(k!==0)$('steps').scrollIntoView({block:'start'})
  if(!k){$('wrap').classList.remove('sheet28');window.scrollTo(0,0)}
}
function browse(mode){
  const search=mode==='search',pending=mode==='award'
  modal(({search:'Buscar en el curso',saved:'Lecciones guardadas',progress:'Mi avance',award:'Certificado del curso'})[mode],
    (search?'<input id="filterLessons" aria-label="Buscar palabras" placeholder="Busca una lección o una idea" autofocus>':
      pending?'<p>Para obtener el certificado, completa el video y aprueba las actividades obligatorias de cada lección.</p>':
      mode==='progress'?'<p>'+escapeHtml($('counter').textContent)+' · '+$('percent').textContent+'</p>':'')+'<div id="matches" aria-live="polite"></div>')
  const clean=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  function results(){
    const q=clean($('filterLessons')?.value.trim()||'')
    $('matches').innerHTML=course.items.map((l,i)=>{
      if(mode==='saved'&&!l.saved||pending&&done(l)||search&&!clean([l.name,l.chapter,l.desc,l.text,l.ideas].join(' ')).includes(q))return ''
      const info=['Video '+l.percent+' %']
      if(l.quiz.length)info.push((l.chapterTest?'Test':'Cuestionario')+(l.passed?' aprobado':' pendiente'))
      if(l.story)info.push(l.casePassed?'Simulador aprobado':l.story.waiting?'Simulador en revisión':'Simulador pendiente')
      return '<button type="button" data-id="'+i+'"><span>'+(i+1)+'. '+escapeHtml(l.name)+'<small>'+info.join(' · ')+'</small></span>'+icon('right')+'</button>'
    }).join('')||'<p>'+(mode==='saved'?'Usa el marcador debajo del video para guardar una lección.':'No hay coincidencias.')+'</p>'
    for(const b of $('matches').querySelectorAll('button'))b.onclick=()=>{
      const i=+b.dataset.id,l=course.items[i]
      visit(i,search||mode==='saved'?0:l.story?.waiting?4:Math.max(0,pendingStep(l)||0))
    }
  }
  if(search)$('filterLessons').oninput=results
  results()
}
function award(){
  if(drawer())toggle(false)
  if(course.items.every(done))certificate()
  else page('certs')
}
$('award').onclick=award
$('myProgress').onclick=()=>page('progress')
$('findLesson').onclick=()=>browse('search')
$('account').onclick=()=>{
  modal(course.user,btn('savedList','Lecciones guardadas','cuenta31')+btn('ayuda10','Ayuda','cuenta31')+btn('policy','Privacidad','cuenta31')+btn('signOut','Borrar mi avance y empezar de nuevo','cuenta31 danger'))
  $('savedList').onclick=()=>page('library')
  $('ayuda10').onclick=()=>{dialogBox.close();showInfo(false)}
  $('policy').onclick=()=>{dialogBox.close();$('privacy').click()}
  $('signOut').onclick=()=>{
    modal('¿Borrar tu avance?','<p>Perderás las lecciones vistas, los tests, el simulador y el certificado de muestra. No se puede deshacer.</p><div class="actions">'+btn('noBorrar','Conservar mi avance','primary')+btn('siBorrar','Sí, borrar todo','danger')+'</div>')
    $('noBorrar').onclick=()=>dialogBox.close()
    $('siBorrar').onclick=()=>{dialogBox.close();$('logout').click()}
    $('noBorrar').focus()
  }
}
for(const [id,k,t,fn] of [
  ['railHome','home','Inicio del curso',()=>page('home')],
  ['railIndex','list','Contenido del curso',()=>$('menu').click()],
  ['railSaved','bookmark','Lecciones guardadas',()=>page('library')],
  ['railProgress','chart','Mi avance',()=>page('progress')],
  ['railAward','seal','Certificado del curso',award],
  ['railHelp','help','Ayuda',()=>showInfo(false)]]){
  const b=document.createElement('button')
  b.id=id;b.title=t;b.setAttribute('aria-label',t);b.innerHTML=icon(k);b.onclick=fn
  $('rail').append(b)
}
$('previousLesson').onclick=()=>visit(course.at-1)
$('nextLesson').onclick=()=>visit(course.at+1)
$('theater').onclick=()=>$('menu').click()
new MutationObserver(()=>{
  if(!course||course.admin)return
  const wide=main.classList.contains('closed')
  $('theater').setAttribute('aria-pressed',String(wide))
  $('theater').title=wide?'Salir del modo cine':'Modo cine'
  highlightStep()
}).observe(main,{attributes:true,attributeFilter:['class']})
async function notebook(l,params){
  const data=await post('/cuaderno',{...link(l),...params})
  Object.assign(l,data)
}
$('pin').onclick=async()=>{
  const l=currentLesson()
  $('pin').disabled=true
  try{
    await notebook(l,{op:'guardar',saved:!l.saved})
    if(l===currentLesson()){
      $('pin').setAttribute('aria-pressed',String(l.saved))
      $('pin').title=l.saved?'Quitar de guardados':'Guardar lección'
      $('pin').setAttribute('aria-label',$('pin').title)
      studentSide()
    }
  }finally{$('pin').disabled=false}
}
function renderNotes(l,a){
  const now=()=>Math.max(0,Math.floor(Math.min(l.duration,videoPlayer.currentTime||0)))
  a.innerHTML='<label for="draftNote">Mis notas personales</label><textarea id="draftNote" maxlength="1000" placeholder="Anota una idea de esta lección"></textarea>'+btn('saveNote','Guardar nota')+'<div id="notesList"></div>'
  const field=$('draftNote'),save=$('saveNote'),list=$('notesList')
  field.value=l.noteDraft||''
  function update(){
    if(!field.value.trim())delete l.noteAt
    else l.noteAt??=now()
    l.noteDraft=field.value
    save.textContent=l.noteAt==null?'Guardar nota':'Guardar nota en '+time(l.noteAt)
    save.disabled=l.noteAt==null||!!l.saving
  }
  field.oninput=()=>{update();writeDraft(l,'note',field.value.trim()?{text:field.value,at:l.noteAt}:null)};update()
  async function change(op){
    if(l.saving)return
    l.saving=true;update()
    try{
      await notebook(l,op)
      if(op.op==='anotar'&&l.noteDraft===op.text){l.noteDraft='';delete l.noteAt;writeDraft(l,'note',null)}
    }catch(e){fail(e)}finally{
      l.saving=false
      if(l===currentLesson()&&tab===5){
        panel()
        $('draftNote').focus({preventScroll:true})
      }
    }
  }
  save.onclick=()=>change({op:'anotar',uid:Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join(''),text:field.value,at:l.noteAt})
  for(const n of l.notes||[]){
    const article=document.createElement('article')
    article.innerHTML='<button aria-label="Ir a '+time(n.at)+'">'+icon('video')+time(n.at)+'</button><p>'+escapeHtml(n.text)+'</p><button class="danger">Eliminar</button>'
    article.firstChild.onclick=()=>{videoPlayer.currentTime=n.at;$('stage').scrollIntoView({block:'nearest'});videoPlayer.focus({preventScroll:true})}
    article.lastChild.onclick=()=>{if(confirm('¿Eliminar esta nota?'))change({op:'quitar',uid:n.uid})}
    list.append(article)
  }
}

function subtitleCues(){
  return currentLesson().text.split('\n').map(s=>s.match(/^(\d+):([0-5]\d)\s+(.+)/)).filter(Boolean).map(a=>({t:60*+a[1]+ +a[2],s:a[3]})).sort((a,b)=>a.t-b.t)}

function enableCaptions(){
  videoPlayer.innerHTML='';
  if(captions)URL.revokeObjectURL(captions);
  let a=subtitleCues();
  if(!a.length)return;
  let fmt=n=>new Date(1000*n).toISOString().slice(11,23)
  captions=URL.createObjectURL(new Blob(['WEBVTT\n\n'+a.map((x,i)=>fmt(x.t)+' --> '+
    fmt(a[i+1]?.t||Math.max(currentLesson().duration,x.t+3))+'\n'+x.s+'\n\n').join('')],{type:'text/vtt'}));
  let t=document.createElement('track');
  t.kind='captions';
  t.label='Español';
  t.srclang='es';
  t.default=true;
  t.src=captions;
  videoPlayer.append(t);
  t.track.mode='hidden'
  marcas10()}
// Cada respuesta y cada texto tienen su propia caducidad. Solo escribe quien edita.
const DRAFTS='dov282:',DAYS7=7*86400000,OWNER=DRAFTS+'cuenta'
let pendingWrites=new Set(),draftClosed=false
const draftId=(l,k)=>DRAFTS+JSON.stringify([course.account,l.id,l.rev,k,
  /^(quizDraft|practiceDraft):/.test(k)?l.tries:k==='selection'?l.story?.count:null])
function draftKeys(){
  return Object.keys(localStorage).filter(k=>k.startsWith(DRAFTS)&&k!==OWNER)
}
function clearDrafts(){
  draftClosed=true
  pendingWrites.clear()
  try{
    localStorage.removeItem(OWNER)
    localStorage.removeItem('dov-borradores')
    for(const id of draftKeys())localStorage.removeItem(id)
  }catch{}
}
function writeDraft(l,k,value){
  if(draftClosed||!course||course.admin||!course.items.includes(l))return
  const id=draftId(l,k)
  try{
    if(localStorage.getItem(OWNER)!==course.account)throw Error()
    if(value==null||value==='')localStorage.removeItem(id)
    else localStorage.setItem(id,JSON.stringify({at:Date.now(),value}))
    pendingWrites.delete(id)
  }catch{
    if(!pendingWrites.size)notifyUser('No se pudo guardar el borrador en este dispositivo. Mantén abierta la pestaña.')
    pendingWrites.add(id)
  }
}
function readDraft(id){
  try{
    const raw=localStorage.getItem(id)
    if(!raw)return
    const d=JSON.parse(raw)
    if(Number.isFinite(d.at)&&Date.now()>=d.at&&Date.now()-d.at<DAYS7)return d.value
  }catch{}
  try{localStorage.removeItem(id)}catch{}
}
function applyDraft(l,k,value,live=false){
  const [kind,idx]=k.split(':')
  if(kind==='quizDraft'||kind==='practiceDraft'){
    const i=Number(idx)
    if(!Number.isInteger(i)||!l.quiz[i])return
    if(value!=null&&(!Number.isInteger(value)||!l.quiz[i].o[value]))return
    const a=l[kind]??=[]
    a[i]=value
    if(live&&l===currentLesson()&&tab===2&&!!l.rehearsing===(kind==='practiceDraft')){
      for(const input of document.querySelectorAll('#test input[name="q'+i+'"]'))input.checked=+input.value===value
      $('test')?.updateCount?.()
    }
  }else if(kind==='selection'){
    if(value!=null&&(!l.story||value.count!==l.story.count||!Number.isInteger(value.choice)||!l.story.options[value.choice]))return
    l.selection=value
    if(live&&l===currentLesson())for(const el of document.querySelectorAll('#decision input'))el.checked=+el.value===value?.choice
  }else if(kind==='note'||kind==='challenge'){
    const note=kind==='note',text=note?value?.text:value
    if(text!=null&&typeof text!=='string')return
    l[note?'noteDraft':'challengeDraft']=text
    if(note)l.noteAt=value?.at
    if(live&&l===currentLesson()){
      const field=$(note?'draftNote':'challengeText')
      if(field&&field!==document.activeElement&&tab===5)panel()
    }
  }
}
function syncDraft(id,live){
  const value=readDraft(id)
  if(!live&&value==null)return
  try{
    const [who,lesson,rev,k]=JSON.parse(id.slice(DRAFTS.length))
    const l=course.items.find(x=>x.id===lesson)
    if(!l||who!==course.account||rev!==l.rev||id!==draftId(l,k)){
      if(!live&&who===course.account&&l&&rev===l.rev&&k.startsWith('quizDraft:')&&JSON.parse(id.slice(DRAFTS.length))[4]<l.tries)localStorage.removeItem(id)
      return
    }
    applyDraft(l,k,value,live)
  }catch{}
}
function restoreDrafts(){
  if(!course||course.admin){clearDrafts();return}
  try{
    if(localStorage.getItem(OWNER)!==course.account)clearDrafts()
    draftClosed=false
    localStorage.setItem(OWNER,course.account)
    for(const id of draftKeys())syncDraft(id,false)
  }catch{draftClosed=false}
}


const post=async (url,data={},file=null)=>{
  const res=await aulaFetch(url,{method:'POST',headers:{'X-DOV':'1',...(file?{'X-Name':encodeURIComponent(file.name)}:{'Content-Type':'application/json'})},body:file||JSON.stringify(data)})
  if(res.status===401&&url!=='/login'){
    // Al caducar la sesión, el mismo alumno puede retomar sus borradores.
    if(url==='/salir')clearDrafts()
    else {draftClosed=true;pendingWrites.clear()}
    location.reload()
    throw Error('Sesión cerrada.')
  }
  if(url==='/avance'&&[502,503,504].includes(res.status))
    throw Object.assign(Error('No se pudo guardar el avance. Comprueba tu conexión.'),{retryProgress:true})
  if(res.status===413)throw Error('El archivo supera el tamaño permitido.')
  const obj=await res.json()
  if(!res.ok)throw Error(obj.error)
  return obj
}
const link=lesson=>({id:lesson.id,rev:lesson.rev})
const field=(label,k,val='',kind='text',required=false)=>'<label class="field">'+
  label+(kind==='area'?'<textarea name="'+k+'" '+(required?'required':'')+'>'+
  escapeHtml(val)+'</textarea>':'<input type="'+kind+'" name="'+k+'" value="'+
  escapeHtml(val)+'" '+(required?'required':'')+(kind==='password'?' minlength="10" maxlength="160"':' maxlength="160"')+
  '>')+'</label>'
const btn=(id,s,css='outline')=>'<button type="button" class="'+css+'" id="'+id+'">'+s+'</button>'
const modal=(title,body,save='')=>{
  videoPlayer.pause()
  document.body.append($('toast'))
  $('toast').textContent=''
  dialogBox.innerHTML='<form id="form"><div class="row"><h2 id="modalHeading">'+escapeHtml(title)+
    '</h2><button type="button" id="quit" aria-label="Cerrar" class="push">'+icon('x')+
    '</button></div>'+body+'<footer><span class="error" role="alert" id="err"></span>'+
    (save?'<button id="save" class="primary">'+save+'</button>':'')+'</footer></form>'
  $('quit').onclick=closeEditor
  $('form').onsubmit=e=>e.preventDefault()
  if(!dialogBox.open)dialogBox.showModal()
  dialogBox.scrollTop=0
}

function fail(e){let t=e.message||String(e);
  if(dialogBox.open&&$('err'))$('err').textContent=t;
  else notifyUser(t)}
window.addEventListener('unhandledrejection',e=>fail(e.reason))

function submit(fn){
  $('form').onsubmit=async e=>{
    e.preventDefault()
    let b=$('save');
    if(b.disabled)return
    b.disabled=true
    try{await fn(new FormData(e.target))}catch(e){fail(e)}finally{b.disabled=false}
  }
}
const guard=$('unsaved')
function closeEditor(){
  if($('save')?.disabled&&(!$('form')?.querySelector('.finish29')||$('form').dataset.sending))return
  if($('form')?.querySelector('.finish29')){
        dialogBox.close();return
  }
  if($('form')?.dataset.dirty)guard.showModal()
  else dialogBox.close()
}
dialogBox.oncancel=e=>{e.preventDefault();closeEditor()}
$('editKeep').onclick=()=>guard.close()
$('editDiscard').onclick=()=>{guard.close();dialogBox.close()}
$('editSave').onclick=()=>{guard.close();$('form').requestSubmit()}
window.addEventListener('beforeunload',e=>{
  if((dialogBox.open&&$('form')?.dataset.dirty)||pendingWrites.size>0){e.preventDefault();e.returnValue=true}
})
window.addEventListener('storage',e=>{
  if(!course||course.admin||draftClosed)return
  if(e.key===OWNER||e.key===null){
    if(e.newValue!==course.account){draftClosed=true;pendingWrites.clear();location.reload()}
  }else if(e.key.startsWith(DRAFTS))syncDraft(e.key,true)
})
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
setInterval(()=>{
  if(course&&!course.admin&&!draftClosed)try{for(const id of draftKeys())readDraft(id)}catch{}
},60000)
function guardEditor(){
  const f=$('form'),mark=()=>{f.dataset.dirty='1'}
  f.oninput=f.onchange=mark
  f.addEventListener('click',e=>{
    if(e.target.closest('button[type="button"]:not(#quit)'))mark()
  },true)
  f.addEventListener('invalid',e=>{
    for(let t=e.target.closest('details');t;t=t.parentElement.closest('details'))t.open=true
  },true)
}
const doc=c=>{
  const date=new Date(c.issued+'T12:00:00').toLocaleDateString('es-PE',{day:'numeric',month:'long',year:'numeric'})
  return '<div class="doc">'+logo+'<div class="seal" aria-hidden="true">'+icon('check')+'</div><h2>Certificado de finalización</h2><p>Se otorga a</p><h1>'+
    escapeHtml(c.name)+'</h1><p>por completar y aprobar el curso</p><h2>'+escapeHtml(c.title)+'</h2><p>'+escapeHtml(date)+
    '</p><div class="certBottom"><div class="signature">'+esc(c.teacher)+'<small>Instructor · DOV Learning</small></div><p class="muestra">Muestra sin validez</p></div></div>'
}


const info=$('info')
$('dismissInfo').onclick=()=>info.close()
$('privacy').onclick=()=>showInfo(true)
$('quickHelp').onclick=$('help').onclick=()=>showInfo(false)
async function showInfo(privacy,lesson){
  videoPlayer.pause()
  $('infoTitle').textContent=privacy?'Privacidad':'¿Necesitas ayuda?'
  $('infoText').innerHTML=(privacy?['Esta demostración no envía datos. Tu nombre, tu avance y tus respuestas quedan en este navegador.','Para borrarlos, abre tu cuenta y elige Borrar mi avance y empezar de nuevo.']:
    ['En el aula real, desde aquí el alumno avisa al instructor con la lección y el motivo.','En esta demostración el aviso no se envía.']).map(t=>'<p>'+t+'</p>').join('')
  if(!info.open)info.showModal()
}

function gate(){
  document.body.className='guest'
  $('gate').innerHTML='<form id="form"><h1>Recorre el curso como alumno</h1><p class="tiny">Es una demostración con un curso ficticio. Tu nombre aparecerá en el aula y en el certificado de muestra.</p>'+
    field('Tu nombre','user','','text',true)+'<div id="notice" class="error" role="alert"></div><button id="save" class="primary">Empezar</button><p class="tiny aviso">Tu avance se guarda solo en este navegador. No se envía a nadie.</p></form>'
  $('form').elements.user.maxLength=60
  submit(async f=>{
    $('notice').textContent=''
    try{await post('/login',Object.fromEntries(f));await load()}catch(e){$('notice').textContent=e.message}
  })
}

async function load(id,initial){
  let c=initial||await post('/aula')
  clearInterval(timer);
  ranges=[];
  previousTime=null;
  videoPlayer.pause();
  videoPlayer.removeAttribute('src');
  videoPlayer.load()
  dialogBox.close();
  $('gate').innerHTML=''
  if(c.wait){
    clearDrafts()
    document.body.className='guest';
    $('gate').innerHTML='<h2>Curso en preparación</h2><p>El instructor aún no ha publicado el contenido.</p>'+
      btn('refresh','Actualizar')+btn('exit','Salir');
    $('refresh').onclick=()=>location.reload();
    $('exit').onclick=logout;
    return}
  document.body.className=''
  course=c
  restoreDrafts()
  document.body.classList.toggle('student',!c.admin)
  $('account').firstElementChild.textContent=c.user.trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase()
  if(!$('nom30'))$('account').insertAdjacentHTML('beforeend','<b class="nom30" id="nom30"></b>')
  $('nom30').textContent=c.user.trim().split(/\s+/)[0]
  $('myKey').hidden=!!c.admin
  for(let k of ['edit','add','change','pick'])$(k).hidden=!c.admin
  $('status').textContent=c.admin?(c.live?'Publicado · Visible para alumnos':c.pending?'Borrador · Tus alumnos siguen en la versión publicada':'Borrador · Solo administración'):''
  select(Math.max(0,c.items.findIndex(lesson=>lesson.id===(id||c.last))))
  if(!c.admin)page('home')
}

async function logout(){videoPlayer.pause();
  await queue;
  await post('/salir');
  clearDrafts()
  location.reload()}
$('logout').onclick=logout
$('myKey').onclick=()=>{
  modal('Cambiar mi clave','<p>Al guardar tendrás que volver a entrar en todos tus dispositivos.</p>'+
    field('Clave actual','current','','password',true)+field('Nueva clave (10 a 160 caracteres)','pwd','','password',true)+
    field('Repetir la nueva clave','again','','password',true),'Guardar y salir')
  for(const input of $('form').querySelectorAll('input'))input.autocomplete=input.name==='current'?'current-password':'new-password'
  submit(async f=>{
    if(f.get('pwd')!==f.get('again'))throw Error('Las claves nuevas no coinciden.')
    await queue
    await post('/mi-clave',{current:f.get('current'),pwd:f.get('pwd')})
    clearDrafts();location.reload()
  })
}
$('list').insertAdjacentHTML('beforebegin','<div id="status"></div>')

// La vista del alumno recibe opciones sin la clave de corrección.

function moveTo(section,focus=true){
  if(!course.admin&&[2,4].includes(section)){
    const l=currentLesson()
    if(section===2&&l.chapterTest&&missing29(l)>=0){
      const index=missing29(l)
      if(course.at!==index)visit(index)
      notifyUser('Completa este video antes del test del capítulo.');return
    }
    if(!videoReady(l)&&!l.tries){notifyUser('Mira el '+l.watchMin+' % del video para continuar.');return}
    if(section===4&&!finalReady(l)){notifyUser('Completa los videos y los tests antes del simulador final.');return}
  }
  if([2,4].includes(section)){
    $('wrap').classList.remove('sheet28')
    videoPlayer.pause()
  }
  tab=section
  panel()
  if(focus){
    const target=[2,4].includes(section)?$('steps'):$('panel')
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'start'})
  }
}
const videoReady=l=>l.percent>=l.watchMin
function pendingStep(l){
  if(!videoReady(l))return 0
  if(l.quiz.length&&!l.passed)return 2
  if(l.story&&!l.casePassed)return 4
  return -1
}
function guide(){
  const l=currentLesson()
  const steps=[[0,'Aprende',videoReady(l)]]
  if(l.quiz.length)steps.push([2,'Practica',l.passed])
  if(l.story)steps.push([4,l.story.waiting?'En revisión':'Decide',l.casePassed])
  $('steps').hidden=!!course.admin
  if(course.admin)return
  const focused=document.activeElement?.dataset.view
  $('steps').innerHTML=steps.map(([k,name,ok],i)=>
    '<button type="button" data-view="'+k+'" class="'+(ok?'ready':'')+'" aria-pressed="'+
    (k===tab||(k===0&&[1,3].includes(tab)))+'" aria-label="'+name+' · '+(k===0?'Video':k===2?'Test':'Simulador')+(ok?' completado':' pendiente')+'">'+
    '<span aria-hidden="true">'+(ok?'✓':i+1)+'</span>'+name+'</button>').join('')
  if(focused)$('steps').querySelector('[data-view="'+focused+'"]')?.focus({preventScroll:true})
  for(const b of $('steps').children)b.onclick=()=>{
    const k=+b.dataset.view
    moveTo(k,k!==0)
    if(k===0)$('stage').scrollIntoView({block:'nearest'})
  }
}
function panel(){
  if(!course.admin)highlightStep()
  const l=currentLesson(),p=$('panel')
  const tabs=course.admin?[[0,'book','Resumen'],[1,'list','Transcripción'],[2,'quiz',l.chapterTest?'Test del capítulo':'Cuestionario'],[3,'folder','Recursos'],[4,'play','Simulador final']].filter(([id])=>id===2?!l.intro:id!==4||!!l.story||course.at===course.items.length-1)
    :[]
  const immersive=!course.admin&&[2,4].includes(tab)
  $('wrap').classList.toggle('overview',tab===0&&!course.admin)
  $('pin').setAttribute('aria-pressed',String(!!l.saved))
  $('pin').title=l.saved?'Quitar de guardados':'Guardar lección'
  $('pin').setAttribute('aria-label',$('pin').title)
  $('lineTabs').hidden=!!immersive
  $('wrap').classList.toggle('immersive',!!immersive)
  $('classTitle28').textContent=l.name
  $('tabs').hidden=!course.admin||!!immersive||tabs.length===1
  $('tabs').innerHTML=tabs.map(([k,ic,s])=>{
    const title=s
    return '<button data-k="'+k+'" aria-label="'+s+'" aria-pressed="'+(k===tab)+'">'+icon(ic)+title+'</button>'
  }).join('')
  for(const b of $('tabs').children)b.onclick=()=>{
    const k=+b.dataset.k
    moveTo(k,false)
    if(!course.admin&&innerWidth<=850&&$('wrap').classList.contains('vertical28')){
      $('wrap').classList.add('sheet28')
      $('wrap').querySelector('.inner').scrollTop=0
    }
    const active=$('tabs').querySelector('[data-k="'+k+'"]')
    active?.focus({preventScroll:true})
    active?.scrollIntoView({block:'nearest',inline:'nearest'})
  }
  document.body.append($('toast'))
  $('toast').textContent=''
  guide()
  p.innerHTML='<div class="label">'+escapeHtml(l.chapter)+' · Lección '+(course.at+1)+' de '+course.items.length+
    '</div><h1>'+escapeHtml(l.name)+'</h1><p class="tiny" id="viewed"></p><div id="activity"></div>'+
    '<div role="status" id="feedback"></div><div class="actions" id="actions"></div>'
  const a=$('activity')
  if(tab===0)a.innerHTML=(course.admin&&l.video&&!subtitleCues().length?'<p class="hint">Sin subtítulos sincronizados. Si hay voz o sonidos relevantes, añade una transcripción con tiempos antes de publicar.</p>':'')+(l.story&&!course.admin?'<p class="required">El simulador es obligatorio para obtener el certificado.</p>':'')+'<p>'+escapeHtml(l.desc||(course.admin?'Edita la lección para agregar un resumen.':''))+'</p>'
  if(tab===1){
    if(!l.text)a.innerHTML='<p>Transcripción no disponible.</p>'
    else for(const line of l.text.split('\n')){
      const stamp=line.match(/^(\d+):([0-5]\d)\s+(.+)/)
      const entry=document.createElement(stamp?'button':'p')
      entry.textContent=line
      if(stamp){
        entry.className='cue'
        entry.onclick=()=>{if(videoPlayer.duration)videoPlayer.currentTime=60*+stamp[1]+ +stamp[2]}
      }
      a.append(entry)
    }
  }
  if(tab===2){
    renderQuiz(l,a)
    quizTools(l,a)
  }
  if(tab===3)a.innerHTML=attachmentLink29(l)||'<p>Sin archivos adjuntos.</p>'
  if(tab===4){if(l.week21)weekIntro(l,a);else renderStory(l,a)}
  if(tab===0&&!course.admin){
    if(!l.desc)a.querySelector('p:not(.required)')?.remove()
    keyIdeas(l,a)
    const meta=$('viewed')
    p.firstElementChild.textContent='Lección '+(course.at+1)+' de '+course.items.length
    $('activity').querySelector('.required')?.remove()
    if(l.intro&&course.objectives)a.querySelector('h3').insertAdjacentHTML('beforebegin','<ul class="obj10">'+course.objectives.split('\n').filter(Boolean).map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>')
    meta.classList.add('sr')
  }
  refreshActions()
  cert()
  if(!course.admin&&tab===2&&l.chapterTest){
    p.querySelector('h1').textContent=l.chapter
    p.firstElementChild.textContent='Test del capítulo '+(chapters29().filter(g=>!course.items[g.ids[0]].intro).findIndex(g=>g.ids.includes(course.at))+1)
    $('activity').querySelector('h2')?.classList.add('sr')
  }
  if(!course.admin&&tab===4&&l.finalCase){
    p.querySelector('h1').textContent='Simulador final'
    p.firstElementChild.textContent=course.name
  }
}
function action(text,fn,primary=false){
  const button=document.createElement('button')
  button.type='button'
  button.className=primary?'primary':'outline'
  button.textContent=text
  button.onclick=fn
  $('actions').append(button)
}
function refreshActions(){acciones();acciones10()}
function acciones(){
  const l=currentLesson(),s=l.story
  $('actions').replaceChildren()
  $('feedback').textContent=''
  $('viewed').textContent=course.admin?'':l.done?'Lección completada · '+l.percent+' % visto':
    l.percent+' % visto · '+(videoReady(l)?'Video completado':'Se requiere '+l.watchMin+' %')
  if(course.admin){
    action('Editar lección',()=>editor(false))
    if(tab===4&&!l.week21&&s?.end)action('Probar de nuevo',()=>play(l,'/practicar'))
    if(course.at+1<course.items.length)action('Siguiente lección →',()=>select(course.at+1))
    return
  }
  if(tab===4&&l.week21)return
  if($('test')||$('decision')||$('readEffect'))return
  if(l.finalCase&&videoReady(l)&&(!l.quiz.length||l.passed)&&!finalReady(l)){
    $('feedback').textContent='Completa las demás lecciones para abrir el simulador final.'
    action('Ir a lo que falta',()=>{const j=course.items.findIndex(v=>v!==l&&!done(v));if(j>=0)visit(j,Math.max(0,pendingStep(course.items[j])))},true)
    return
  }
  const next=course.at+1
  const onward=()=>{
    if(course.items.every(done))return
    const all=course.items.map((v,i)=>({v,i,step:pendingStep(v)})).filter(({v,i})=>!done(v)&&i!==course.at)
    const actionable=all.filter(({v,step})=>step===0||
      step===2&&v.tries<v.maxTries||
      step===4&&(!v.finalCase||finalReady(v))&&!v.story?.waiting&&(!v.story?.end&&v.story?.mode!=='practice'||v.story?.remaining>0))
    const target=actionable.find(x=>x.i>=next)||actionable[0]
    if(target){
      const sequential=target.i===next
      action(sequential?'Siguiente: '+target.v.name:'Ir a lo que falta',()=>{
        select(target.i)
        if(target.step>0)moveTo(target.step)
      },true)
      return
    }
    const pending=all.find(x=>x.step===2||!x.v.story?.waiting)||all[0]
    if(pending){
      const review=pending.step===4&&pending.v.story?.waiting
      $('feedback').textContent='Lección '+(pending.i+1)+' · '+(review?
        'Simulador pendiente de revisión. Ya terminaste lo que puedes hacer por ahora.':
        'Necesitas otro intento del '+(pending.step===2?'cuestionario':'simulador')+'. Puedes solicitarlo en Ayuda.')
      action('Pedir ayuda',()=>showInfo(false,pending.v),true)
    }
  }
  if(tab===0&&l.revisiting)return
  if(tab===4&&s?.waiting){
    onward()
    if(!$('actions').childElementCount)action('Pedir ayuda',()=>showInfo(false,l),true)
    return
  }
  const step=tab===4&&s?.end&&!l.casePassed?4:tab===2&&l.tries&&!l.passed?2:pendingStep(l)
  if(step===0){
    // El test se abre al ver el video; mientras tanto se anuncia.
    if(l.quiz.length){
      action('Siguiente: Test del capítulo',()=>{},true)
      $('actions').lastChild.disabled=true
      $('feedback').textContent='El test se abre cuando termines el video.'
    }else if(next<course.items.length)action('Siguiente: '+course.items[next].name,()=>visit(next),true)
  }else if(step===2){
    if(l.chapterTest&&missing29(l)>=0){
      action('Completar videos del capítulo',()=>visit(missing29(l)),true)
      return
    }
    const left=l.maxTries-l.tries
    if(left<=0)$('feedback').textContent='Sin intentos disponibles. Pide otro intento a tu instructor.'
    const title=left<=0?'Practicar sin nota':l.tries?'Volver a intentar':l.chapterTest?'Resolver test del capítulo':'Resolver cuestionario'
    action(title,()=>{
      l.rehearsing=left<=0
      l.answering=true
      moveTo(2)
    },true)
  }else if(step===4){
    if(l.week21){
      action(s.phase==='report'?'Revisar simulador':s.turn?'Continuar simulador':'Iniciar simulador',()=>openWeek21(l),true)
      if(s.official&&!s.remaining&&!l.casePassed)action('Pedir otro intento',()=>showInfo(false,l))
      return
    }
    if(s.waiting){
      $('feedback').textContent='Simulador pendiente de revisión del instructor. Puedes continuar con otra lección.'
      onward()
    }else if(s.end&&s.remaining>0){
      action('Volver a intentar el simulador · '+s.remaining+' disponible'+(s.remaining===1?'':'s'),
        ()=>play(l,'/reintentar',{count:s.count}),true)
    }else if(s.end){
      $('feedback').textContent='Sin intentos evaluados del simulador. Pide otro intento a tu instructor.'
      action('Practicar sin nota',()=>play(l,'/practicar'),true)
    }else{
      action(s.authorized?'Iniciar intento autorizado':s.mode==='practice'?'Continuar ensayo sin nota':s.turn?'Continuar simulador':'Iniciar simulador',()=>moveTo(4),true)
    }
  }else onward()
  if($('feedback').textContent.includes('Pide otro intento'))action('Pedir ayuda',()=>showInfo(false,l))
  if(tab===2&&l.tries>=l.maxTries&&!l.passed){
    const ask=Array.from($('actions').children||[]).find(b=>b.textContent==='Pedir ayuda')
    if(ask){
      ask.textContent=l.asked?'Solicitud enviada':'Pedir otro intento'
      ask.disabled=!!l.asked
      ask.onclick=async()=>{ask.disabled=true;try{await post('/ayuda',{...link(l),reason:'Cuestionario'});l.asked=true;ask.textContent='Solicitud enviada';notifyUser('El instructor recibió la solicitud. Actualiza al recibir autorización.')}catch(e){ask.disabled=false;throw e}}
    }
  }
  if(tab===2&&l.passed)action(l.chapterTest?'Repasar test sin nota':'Repasar cuestionario sin nota',()=>{
    l.rehearsing=true;l.answering=true;moveTo(2)
  })
  if(!l.week21&&tab===4&&s?.end&&l.casePassed)action('Practicar sin nota',()=>play(l,'/practicar'))
  if(tab===4&&!s?.waiting)action('Volver a la lección',()=>moveTo(0))
}
function renderQuiz(l,a){
  if(!l.quiz.length){a.innerHTML='<p>Esta lección no requiere cuestionario.</p>';return}
  const practice=!!l.rehearsing
  const quedan=l.maxTries-l.tries,total=l.quiz.length,aciertos=Math.round(l.score*total/100)
  a.innerHTML='<h2>Test del capítulo</h2>'
  if(l.score==null||l.answering&&!l.passed&&!practice)a.innerHTML+='<p class="tiny">'+total+' preguntas · Apruebas con 2 aciertos · '+(l.tries?quedan===1?'Te queda 1 intento':'Te quedan '+quedan+' intentos':'Tienes '+l.maxTries+' intentos')+'</p>'
  else a.innerHTML+='<div class="res30"><b>'+(l.passed?'Aprobado. ':'')+'Acertaste '+aciertos+' de '+total+'</b>'+
    (l.passed?(l.story&&!l.casePassed?'Te falta aprobar el simulador final.':'Ya puedes seguir con el curso.'):'Necesitas 2 para aprobar. '+(quedan>1?'Te quedan '+quedan+' intentos.':quedan===1?'Te queda 1 intento.':'Ya usaste tus '+l.maxTries+' intentos.'))+'</div>'
  if(l.practiceScore!=null)a.innerHTML+='<p>Ensayo sin nota · '+l.practiceScore+' %</p>'
  const editing=course.admin||l.answering||(!l.passed&&l.tries===0)
  if(!editing){
    const review=l.practiceScore!=null?l.practiceReview:l.review
    if(review?.length)a.innerHTML+=review.map((r,i)=>'<article class="explain"><h3>'+(i+1)+'. '+escapeHtml(l.quiz[i].q)+'</h3><strong class="'+
      (r.correct?'yes':'revise')+'">'+(r.correct?'✓ Acertaste':'Por revisar')+'</strong><p>Tu respuesta · '+escapeHtml(l.quiz[i].o[r.answer])+'</p>'+
      (r.why?'<p>'+escapeHtml(r.why)+'</p>':'')+'</article>').join('')
    return
  }
  const draftKey=practice?'practiceDraft':'quizDraft'
  const saved=l[draftKey]??=[]
  if(practice)a.innerHTML+='<p>Ensayo sin nota. Tu resultado oficial se conserva.</p>'
  a.innerHTML+='<form id="test">'+l.quiz.map((q,i)=>'<fieldset><legend>'+(i+1)+'. '+escapeHtml(q.q)+'</legend>'+
    q.o.map((o,j)=>'<label class="option"><input required type="radio" name="q'+i+'" value="'+j+'" '+(saved[i]===j?'checked':'')+'> '+escapeHtml(o)+'</label>').join('')+
    '</fieldset>').join('')+'<p id="answered" role="status" class="tiny"></p><button class="primary">'+(practice?'Comprobar ensayo':'Enviar respuestas')+'</button></form>'
  const form=$('test')
  const countAnswers=()=>{$('answered').textContent=form.querySelectorAll('input:checked').length+' de '+l.quiz.length+' respondidas'+
    (!course.admin&&!practice&&l.tries+1===l.maxTries?' · Último intento. Revisa tus respuestas antes de enviar.':'')}
  countAnswers()
  form.updateCount=countAnswers
  form.onchange=e=>{
    const idx=Number(e.target.name.slice(1))
    saved[idx]=+e.target.value
    writeDraft(l,draftKey+':'+idx,saved[idx])
    countAnswers()
  }
  form.onsubmit=async e=>{
    e.preventDefault()
    if(l.busy)return
    l.busy=true
    const f=new FormData(form),b=form.querySelector('button')
    b.disabled=true
    try{
      const result=await post('/quiz',{...link(l),attempt:l.tries+1,practice,answers:l.quiz.map((q,i)=>Number(f.get('q'+i)))})
      l.quiz.forEach((_,i)=>writeDraft(l,draftKey+':'+i,null))
      delete l[draftKey]
      Object.assign(l,result,{answering:false,rehearsing:false})
      side()
      if(l===currentLesson()&&tab===2)moveTo(2)
    }finally{l.busy=false;b.disabled=false}
  }
}
function routeSummary(route,title){
  if(!route?.length)return ''
  return '<details class="journey" open><summary>'+title+'</summary>'+route.map((d,i)=>
    '<article><h3>'+(i+1)+'. '+escapeHtml(d.prompt)+'</h3><p><b>Elegiste</b> · '+escapeHtml(d.choice)+'</p><p>'+escapeHtml(d.effect)+'</p></article>').join('')+'</details>'
}
function renderStory(l,a){
  const s=l.story
  if(!s){a.innerHTML='<p>Esta lección no tiene un simulador.</p>';return}
  if(s.waiting){a.innerHTML='<div class="hint">Simulador en revisión. '+(course.admin?'Configura los destinos en Editar lección y publica.':'El instructor debe completar este simulador. Puedes seguir con otra lección.')+'</div>';return}
  const practice=s.mode==='practice'
  const feedback=(s.feedback||'').split('\n')
  const effect=feedback.shift(),tip=feedback.join(' ').trim()
  a.innerHTML='<div id="story"><div class="row"><h2>'+(practice?'Ensayo sin nota':s.end?'Resultado':'Decisión '+(l.effectPending===s.count&&s.feedback?s.turn:s.turn+1)+(l.finalCase&&course.structured?' de 3':''))+'</h2><span class="label push">'+
    (practice?'Tu nota se conserva':(s.authorized?'Intento autorizado · ':'')+'Intento '+s.attempt+' de '+s.limit)+'</span></div></div>'
  const root=$('story')
  if(s.first&&(s.attempt>1||practice))root.innerHTML+='<p class="tiny">Primer intento · '+escapeHtml(s.first)+(practice&&s.official?' · Nota oficial · '+escapeHtml(s.official):'')+'</p>'
  if(l.effectPending===s.count&&s.feedback&&!course.admin){
    root.innerHTML+='<div class="outcome" role="status"><div class="label">Consecuencia</div><h3>'+
      escapeHtml(s.end?effect:s.feedback)+'</h3><p>Elegiste · '+escapeHtml(s.selected)+'</p></div>'+
      btn('readEffect',s.end?'Ver mi recorrido →':'Continuar el simulador →','primary')
    $('readEffect').onclick=()=>{l.effectRead=s.count;delete l.effectPending;moveTo(4)}
    return
  }
  if(!s.end&&s.feedback&&l.effectRead!==s.count)root.innerHTML+='<div class="outcome" role="status"><b>Elegiste · '+escapeHtml(s.selected)+'</b><p>'+escapeHtml(s.feedback)+'</p></div>'
  if(s.end){
    root.innerHTML+='<div class="outcome"><b>'+(practice?'Ensayo · ':'')+escapeHtml(s.end)+'</b>'+
      (practice?'<p>El ensayo no modifica el resultado oficial.</p>':'')+'</div>'+
      (tip?'<p class="closing291"><strong>Qué puedes mejorar</strong><br>'+escapeHtml(tip)+'</p>':'')+
      routeSummary(s.route?.map((d,i)=>i===s.route.length-1?{...d,effect}:d),'Tus decisiones y sus consecuencias')+
      (s.route?.length?'':s.feedback?'<p>'+escapeHtml(s.selected)+' · '+escapeHtml(s.feedback)+'</p>':'')+
      routeSummary(s.lastGraded,'Último recorrido evaluado')
  }else{
    root.innerHTML+='<form id="decision"><fieldset><legend>'+escapeHtml(s.prompt)+'</legend>'+
      s.options.map((option,i)=>'<label class="option"><input type="radio" name="answer" value="'+i+'" required> '+escapeHtml(option)+'</label>').join('')+
      '</fieldset><p class="tiny">'+(practice?'Este ensayo no cambia tu nota.':'Tu elección cuenta para este intento.')+'</p><button class="primary">Confirmar decisión</button></form>'
    $('decision').onchange=e=>{l.selection={count:s.count,choice:+e.target.value};writeDraft(l,'selection',l.selection)}
    if(l.selection?.count===s.count)$('decision').querySelectorAll('input')[l.selection.choice].checked=true
    $('decision').onsubmit=e=>{
      e.preventDefault()
      play(l,'/caso',{choice:Number(new FormData(e.target).get('answer')),step:s.step,count:s.count})
    }
  }
  if(l.sim){
    const helper=document.createElement('details')
    helper.innerHTML='<summary>Práctica adicional · sin nota</summary>'
    helper.ontoggle=()=>{if(helper.open&&!helper.querySelector('iframe'))helper.insertAdjacentHTML('beforeend','<iframe sandbox="allow-scripts" title="Simulador de la lección" src="/archivo/'+l.sim+'"></iframe>')}
    a.prepend(helper)
  }
}
async function play(l,path,values={}){
  if(l.busy)return
  l.busy=true
  const b=$('panel').querySelector('button.primary')
  if(b)b.disabled=true
  try{
    const result=await post(path,{...link(l),...values})
    writeDraft(l,'selection',null)
    Object.assign(l,result)
    if(path==='/caso')l.effectPending=l.story.count
    else delete l.effectPending
    delete l.selection
    side()
    if(l===currentLesson())moveTo(4)
  }finally{if(b)b.disabled=false;l.busy=false}
}
const opinions29=['Nada probable','Poco probable','Bastante probable','Muy probable']
function face29(i){
  const mouth=['M6 16Q12 8 18 16','M8 15Q12 12 16 15','M7 14Q12 20 17 14','M6 13H18Q12 24 6 13Z'][i]
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.7"/><path d="M8.5 9h.35m6.3 0h.35" stroke-width="2.1"/><path d="${mouth}"/></svg>`
}
async function certificate(){
  async function issue(body){
    const c=await post('/certificado',body)
    course.issued=true
    if(!hub.hidden)page(hub.dataset.view)
    side()
    refreshActions();cert()
    modal('Tu certificado',doc(c)+'<p class="tiny">En el aula real el alumno lo imprime, lo guarda en PDF y comparte un enlace para verificarlo.</p>')
  }
  if(course.issued)return issue({})
  modal('¡Aprobaste el curso, '+course.user.trim().split(/\s+/)[0]+'!',`
    <div class="finish29"><p><strong>1 · Tu opinión</strong> ${icon('arrow')} 2 · Certificado</p>
    <fieldset><legend>¿Qué tan probable es que recomiendes este curso a un colega?</legend>
    <p>Elige una carita para ver tu certificado.</p><div class="faces29">
    ${opinions29.map((label,i)=>`<label><input required name="rating" type="radio" value="${i+1}">${face29(i)}${label}</label>`).join('')}
    </div></fieldset>
    <details><summary>Añadir un comentario (opcional)</summary>
    <label class="field">¿Qué te llevas del curso o qué mejorarías?<textarea name="comment" maxlength="600" rows="3"></textarea></label>
    <p class="tiny">En esta demostración tu respuesta no se envía ni se publica.</p>
    <label><input type="checkbox" name="consent"> Autorizo a DOV Learning a publicar mi comentario con el nombre y el cargo que indique en su web y redes sociales.</label>
    <div id="author29" hidden>${field('Nombre para publicar','publicName')+field('Cargo (opcional)','job')}</div></details></div>`,'Enviar y ver mi certificado')
  const f=$('form').elements
  $('save').disabled=true
  for(const radio of f.rating)radio.onchange=()=>{$('save').disabled=false}
  f.publicName.maxLength=f.job.maxLength=100
  f.consent.onchange=()=>{
    $('author29').hidden=!f.consent.checked
    f.publicName.required=f.comment.required=f.consent.checked
  }
  guardEditor()
  submit(async data=>{
    const consent=data.has('consent')
    const form=$('form')
    form.dataset.sending='1'
    try{await issue({edition:course.edition,rating:+data.get('rating'),comment:data.get('comment'),consent,
      publicName:consent?data.get('publicName'):'',job:consent?data.get('job'):''})}finally{delete form.dataset.sending}
  })
}


$('sideEnd').onclick=()=>{if(drawer())toggle(false);certificate()}
$('courseEnd').onclick=certificate
function cert(){
  if(course.admin||$('test')||$('decision')||$('readEffect')||!course.items.every(done)||$('actions').querySelector('.primary'))return
  const b=document.createElement('button')
  b.className='primary certAction';b.textContent=course.issued?'Ver mi certificado':'Obtener certificado';b.onclick=certificate
  $('actions').prepend(b)
}




// Enviar tramos vistos en orden. Solo el servidor determina si la lección se completó.

const SAVE_EVERY=10000
let lastFlush=0
function flush(event='tick'){
  if(!course||!currentLesson()||!videoPlayer.hasAttribute('src')||!videoPlayer.duration)return
  const lesson=currentLesson(),body={...link(lesson),event,rate:Math.min(2,videoPlayer.playbackRate),pos:videoPlayer.currentTime,ranges:mergeVideoCoverageRanges(ranges)}
  if(lesson.offline)return
  const limit=Date.now()+15000
  lastFlush=Date.now()
  ranges=[]
  queue=queue.then(async()=>{
    if(lesson.offline)return
    let r
    // Solo repetir el mismo avance ante un corte breve. No repetir evaluaciones.
    while(!r)try{if(lesson.offline)return; r=await post('/avance',body)}catch(e){
      if(!(e instanceof TypeError||e.name==='TimeoutError'||e.retryProgress)||Date.now()>=limit)throw e
      if(lesson===currentLesson()&&$('sync'))syncNote('Conexión inestable. Guardando desde '+time(lesson.pos||0)+'…',false)
      await new Promise(next=>setTimeout(next,1000))
    }
    if(lesson.offline)return
    if(lesson===currentLesson()&&$('sync'))syncNote('')
    const reached=r.percent>=lesson.watchMin&&lesson.percent<lesson.watchMin
    let changed=r.done!==lesson.done
    Object.assign(lesson,{pos:r.pos,percent:r.percent,done:r.done})
    if(changed||reached)side()
    if(!course.admin&&!dialogBox.open&&!hub.hidden&&hub.dataset.view)page(hub.dataset.view,true)
    if(lesson===currentLesson()&&$('viewed')){
      if(!course.admin)updateStamp(lesson)
      if(course.admin)return
      const focus=$('actions').contains(document.activeElement)
      guide();refreshActions();cert()
      if(focus)$('actions').querySelector('button')?.focus({preventScroll:true})
    }

  }).catch(e=>{
    if(!$('sync')){fail(e);return}
    stopOnDisconnect(lesson,body.ranges[0]?.[0])
  })
}

function syncNote(message,button=true){
  $('sync').hidden=!message
  $('syncText').textContent=message
  $('resumeSync').hidden=!button
}
function stopOnDisconnect(lesson,start){
  if(lesson.offline)return
  lesson.offline=true
  lesson.restart=Math.min(lesson.pos||0,start??lesson.pos??0)
  if(lesson!==currentLesson())return
  clearInterval(timer)
  previousTime=null;ranges=[]
  videoPlayer.pause()
  syncNote('Guardado interrumpido. Video en pausa. Retoma desde '+time(lesson.restart)+'.')
}
async function reconnect(){
  const lesson=currentLesson()
  if(!lesson?.offline||lesson.checking)return
  lesson.checking=true
  $('resumeSync').disabled=true
  try{
    await queue
    const data=await post('/aula')
    const saved=data.items?.find(x=>x.id===lesson.id&&x.rev===lesson.rev)
    if(lesson!==currentLesson())return
    if(!saved){syncNote('La lección cambió. Actualiza el aula antes de continuar.',false);return}
    const pos=Math.min(lesson.restart,saved.pos)
    Object.assign(lesson,{pos,percent:saved.percent,done:saved.done,offline:false})
    previousTime=null;ranges=[]
    videoPlayer.currentTime=pos
    side();guide();refreshActions();cert()
    syncNote('Avance comprobado. Pulsa reproducir desde '+time(pos)+'.',false)
  }catch{
    if(lesson===currentLesson())syncNote('Aún sin conexión. Último punto confirmado · '+time(lesson.restart))
  }finally{lesson.checking=false;$('resumeSync').disabled=false}
}
$('resumeSync').onclick=reconnect
window.addEventListener('offline',()=>{
  if(course&&videoPlayer.hasAttribute('src')&&!videoPlayer.paused)stopOnDisconnect(currentLesson(),ranges[0]?.[0])
})
window.addEventListener('online',()=>{if(course&&currentLesson().offline)reconnect()})

let watching29=false
function select(i){
  watching29=false
  if(!course.admin)showClass()
  $('wrap').classList.remove('sheet28')
  $('wrap').classList.add('vertical28')
  if(videoPlayer.hasAttribute("src")){flush("pause");
    videoPlayer.pause()}
  clearInterval(timer);
  previousTime=null;
  ranges=[]
  videoPlayer.onloadedmetadata=null;
  videoPlayer.removeAttribute('poster')
  videoPlayer.removeAttribute('src');
  videoPlayer.innerHTML='';
  videoPlayer.load()
  if(drawer())toggle(false)
  course.at=i;
  tab=0;
  side();
  panel()
  const lesson=currentLesson()
  syncNote(lesson.offline?'Recupera tu avance desde '+time(lesson.restart)+'.':'')
  videoPlayer.hidden=$('tools').hidden=!lesson.video
  $('stage').classList.remove('visto10','quieto10')
  marcas10();mandos10()
  $('drop').hidden=$('art').hidden=!!lesson.video
  $('stage').classList.toggle('empty',!lesson.video)
  if(lesson.video){
    if(!lesson.pos&&coverUrl(lesson))videoPlayer.poster=coverUrl(lesson)
    videoPlayer.onloadedmetadata=()=>{
      if(lesson!==currentLesson())return;
      if(lesson.pos>0&&lesson.pos<videoPlayer.duration-.4)videoPlayer.currentTime=lesson.pos
      videoPlayer.playbackRate=+$('speed').value;
      enableCaptions()}
    videoPlayer.src=rutaVideo(lesson.video)
    // Prepara este video y el siguiente.
    for(const l of course.items.slice(course.at,course.at+2))traerVideo(l.video).then(url=>{
      if(l===currentLesson()&&!videoPlayer.src.startsWith('blob:')&&videoPlayer.paused&&!videoPlayer.currentTime)videoPlayer.src=url
    }).catch(()=>{})
  }
  window.scrollTo(0,0)
}
videoPlayer.onerror=async()=>{
  if(!videoPlayer.hasAttribute('src'))return
  const l=currentLesson(),directo=!videoPlayer.src.startsWith('blob:')
  try{
    if(!directo)throw Error()
    const url=await traerVideo(l.video)
    if(l===currentLesson())videoPlayer.src=url
  }catch{notifyUser('No se pudo reproducir el video. Revisa tu conexión y actualiza la página.')}
}
function beginWatch(){
  if(currentLesson().offline){videoPlayer.pause();reconnect();return}
  // seeked y playing pueden llegar juntos. Un inicio duplicado descarta crédito de reproducción.
  if(watching29||videoPlayer.paused||videoPlayer.seeking)return
  watching29=true
  previousTime=videoPlayer.currentTime<0.04?0:videoPlayer.currentTime
  clearInterval(timer)
  flush('play')
  timer=setInterval(()=>flush(),SAVE_EVERY)
}
videoPlayer.onplaying=beginWatch
videoPlayer.onpause=()=>{
  if(!videoPlayer.paused)return
  watching29=false
  clearInterval(timer)
  if(previousTime!==null && !videoPlayer.seeking && videoPlayer.currentTime>previousTime &&
     videoPlayer.currentTime-previousTime<3)ranges.push([previousTime,videoPlayer.currentTime])
  previousTime=null
  flush('pause')
}
videoPlayer.onwaiting=()=>{
  watching29=false
  clearInterval(timer)
  previousTime=null
  flush('pause')
}
videoPlayer.onseeking=()=>{
  watching29=false
  clearInterval(timer)
  previousTime=null
  flush('seek')
}
videoPlayer.onseeked=()=>{
  if(!videoPlayer.paused)beginWatch()
  else flush('pause')
}
videoPlayer.onratechange=()=>{
  if(!videoPlayer.paused)flush()
}
videoPlayer.ontimeupdate=()=>{
  if(!course?.admin)currentIdea()
  if(!videoPlayer.duration||videoPlayer.seeking||!videoPlayer.hasAttribute('src'))return
  let t=videoPlayer.currentTime
  if(previousTime!==null&&t>previousTime&&t-previousTime<3)ranges.push([previousTime,t])
  previousTime=videoPlayer.paused?null:t
  // Al alcanzar el mínimo, guardar ya: el alumno no espera al siguiente turno.
  const l=currentLesson(),fresh=ranges.reduce((sum,r)=>sum+r[1]-r[0],0)
  if(l.percent<l.watchMin&&l.percent+100*fresh/videoPlayer.duration>=l.watchMin&&Date.now()-lastFlush>=4000)flush()
}
videoPlayer.onended=()=>{
  const l=currentLesson()
  flush('pause')
  queue.then(()=>{
    if(course.admin||l.offline||l!==currentLesson()||!videoPlayer.ended||!hub.hidden||[2,4].includes(tab))return
    const step=pendingStep(l)
    if(step>0&&!(step===2&&l.chapterTest&&missing29(l)>=0)){l.revisiting=false;moveTo(step)}
    else $('actions').scrollIntoView({block:'nearest'})
  })
}

window.addEventListener('pagehide',()=>{if(!videoPlayer.paused)flush()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!videoPlayer.paused)flush()})
$('speed').onchange=()=>videoPlayer.playbackRate=+$('speed').value
$('back').onclick=()=>videoPlayer.currentTime=Math.max(0,videoPlayer.currentTime-10)
$('forward').onclick=()=>videoPlayer.currentTime=Math.min(videoPlayer.duration,videoPlayer.currentTime+10)

async function change(path,data={},id=currentLesson().id){
  videoPlayer.pause();
  await queue
  const r=await post(path,{version:course.version,...data})
  await load(id||r.id)
}

// Publicar, ocultar y reanudar son operaciones independientes del borrador.

function program29(){
  const structured=course.structured??!course.items.some(l=>l.quiz.length&&!l.chapterTest)
  modal('Ficha del curso',field('Título del curso','title',course.name,'text',true)+
    field('Instructor','teacher',course.teacher)+field('Cargo o presentación breve','bio',course.bio)+
    '<label class="field">Foto del instructor (opcional)<select name="portrait"><option value="">Sin foto</option>'+
    course.items.filter(l=>l.coverFile).map(l=>'<option value="'+esc(l.id)+'" '+(l.id===course.portrait?'selected':'')+'>Portada · '+esc(l.name)+'</option>').join('')+'</select></label>'+
    field('Perfil personal de LinkedIn','linkedin',course.linkedin,'url')+
    '<p class="tiny">El nombre y el enlace https://www.linkedin.com/in/… son obligatorios para publicar. El alumno podrá abrir tu perfil desde «Perfil en LinkedIn».</p>'+
    field('Bienvenida','welcome',course.welcome,'area')+field('Qué aprenderás · un objetivo por línea','objectives',course.objectives,'area')+
    `<label><input type="checkbox" name="structured" ${structured?'checked':''}> Recorrido por capítulos</label>
    <p class="tiny">Aprende → Practica → Decide. La bienvenida va sola, sin test. Cada capítulo incluye un test de 3 preguntas. Elige el simulador de liderazgo o crea tu propio recorrido al final del curso. Desmarca solo para conservar un curso anterior con preguntas por lección.</p>`,'Guardar ficha')
  const fields=$('form').elements
  for(const [k,n] of Object.entries({teacher:120,bio:200,linkedin:500,welcome:1200,objectives:1200}))fields[k].maxLength=n
  guardEditor()
  submit(async data=>{
    await change('/programa',{...Object.fromEntries(data),structured:data.has('structured')})
    manage()
  })
}
function canAdd291(){
  const active=currentLesson()
  return !active.intro&&course.items.filter(x=>x.chapter.trim().toLowerCase()===active.chapter.trim().toLowerCase()).length<3
}
function chaptersAdmin29(){
  const groups=chapters29(),full=groups.filter(g=>!course.items[g.ids[0]].intro).length>=3
  modal('Capítulos y evaluaciones',`<p>De 1 a 3 capítulos, con 1 a 3 lecciones cada uno. La bienvenida opcional va aparte. El simulador cierra el curso.</p>
  ${groups.map(({name,ids},j)=>{
    const l=course.items[ids.at(-1)]
    return `<article class="task29"><h3>${esc(name)}</h3>
    <p>${lessonCount(ids.length,ids.length).replace(/^\d+ de /,'')} · ${l.intro?'Bienvenida':l.chapterTest?l.quiz.length+' preguntas':'Sin test de capítulo'}${l.finalCase?' · Simulador final':''}</p>
    <div class="actions">${[['add','Añadir lección'],['test','Editar test'],['simulator','Editar simulador'],['rename','Renombrar'],['up','Subir'],['down','Bajar'],['delete','Eliminar']].map(([key,t])=>
      (key==='add'&&ids.length>=3||key==='simulator'&&(j!==groups.length-1||l.intro)||key==='up'&&(!j||groups[j-1].ids.some(i=>course.items[i].intro))||key==='down'&&(j===groups.length-1||l.intro)||key==='delete'&&groups.length===1||l.intro&&['add','test'].includes(key))?'':`<button type="button" data-group="${j}" data-op="${key}" class="${key==='delete'?'danger':'outline'}">${t}</button>`).join('')}</div></article>`
  }).join('')}${btn('newGroup29','Nuevo capítulo','primary')}${btn('backManage29','Volver a Gestionar')}`)
  $('backManage29').onclick=manage
  async function update(op,g,chapter='',confirm=''){
    const r=await post('/capitulo',{op,version:course.version,id:g?course.items[g.ids[0]].id:'',chapter,confirm})
    await load(r.id)
    chaptersAdmin29()
  }
  function form(op,g){
    const remove=op==='delete'
    modal(remove?'Eliminar capítulo':g?'Renombrar capítulo':'Nuevo capítulo',
      remove?'<p>Se quitarán del borrador las '+g.ids.length+' lecciones de este capítulo. Escribe <b>'+esc(g.name)+'</b> para confirmar.</p>'+field('Confirmación','confirm','','text',true):
      field('Nombre del capítulo','chapter',g?.name,'text',true)+(g?'':'<p>Se creará una primera lección vacía.</p>'),remove?'Eliminar del borrador':'Guardar')
    guardEditor()
    submit(data=>update(op,g,data.get('chapter')||'',data.get('confirm')||''))
  }
  $('newGroup29').hidden=full
  $('newGroup29').onclick=()=>form('new')
  for(const b of dialogBox.querySelectorAll('[data-group]'))b.onclick=async()=>{
    const g=groups[+b.dataset.group],op=b.dataset.op
    if(['rename','delete'].includes(op))return form(op,g)
    if(['test','add','simulator'].includes(op)){
      dialogBox.close();select(g.ids.at(-1));tab=op==='test'?2:op==='simulator'?4:0
      editor(op==='add')
      if(op==='test'){
        $('form').elements.chapterTest.checked=true
        while($('quizList').children.length<3)addQuestion()
        $('quizList').closest('details').scrollIntoView()
      }
      if(op==='simulator'){
        $('form').elements.finalCase.checked=true
        $('caseList').closest('details').scrollIntoView()
      }
      return
    }
    await update(op,g)
  }
}
async function opinionsAdmin29(){
  const data=(await post('/reporte')).filter(r=>r.feedback)
  const list=data.sort((a,b)=>b.feedback.at-a.feedback.at)
  modal('Opiniones del curso',`<p>${list.length} respuestas de la edición publicada. Solo administración puede consultarlas.</p>
  <div class="counts29">${opinions29.map((label,i)=>`<div>${face29(i)}${label}<strong>${list.filter(r=>r.feedback.rating===i+1).length}</strong></div>`).join('')}</div>
  <p>El permiso para usar un testimonio no lo publica automáticamente.</p>
  <a href="/avance.xlsx" download>Descargar reporte en Excel</a>
  ${list.map(({name,feedback:f})=>`<article class="task29"><strong>${esc(name)} · ${opinions29[f.rating-1]}</strong>
  <p>${esc(f.comment||'Sin comentario')}</p>${f.consent?'<b>Testimonio autorizado</b><p>'+[f.publicName,f.job].filter(Boolean).map(esc).join(' · ')+'</p>':'<small>Uso interno</small>'}</article>`).join('')}
  ${btn('backManage29','Volver a Gestionar')}`)
  $('backManage29').onclick=manage
}


function manage(){
  modal('Gestionar curso','<p>'+escapeHtml(course.name)+'</p><div class="actions">'+(course.live?'':btn('publish',course.pending?'Publicar cambios':'Publicar curso','primary'))+
    (course.canResume?btn('resume','Mostrar última publicación'):'')+ (course.live||course.pending?btn('hideCourse','Ocultar curso','outline'):'')+
    btn('program29','Ficha del curso')+btn('chapters29','Capítulos y tests')+btn('learners','Alumnos y avance')+btn('opinions29','Opiniones')+'</div><p class="tiny">Los cambios quedan en borrador. Tus alumnos conservan la última versión publicada hasta que publiques los cambios.</p><h3>Lecciones</h3>'+
    course.items.map((lesson,i)=>'<div class="row"><span class="clip">'+(i+1)+'. '+
    escapeHtml(lesson.name)+'</span><div class="actions push" style="flex-wrap:nowrap;gap:0">'+
    (i?'<button type="button" id="up'+i+'" aria-label="Subir lección '+(i+1)+'">↑</button>':'')+
    (i+1<course.items.length?'<button type="button" id="down'+i+'" aria-label="Bajar lección '+
    (i+1)+'">↓</button>':'')+btn('del'+i,'Eliminar','danger mini')+'</div></div>').join('')+
    '<div class="actions">'+btn('rename','Editar lección actual')+btn('newLesson','Añadir lección')+
    '</div><details><summary>Copias de seguridad</summary><p><a href="/exportar">Exportar curso con videos</a></p><p class="tiny">Incluye las soluciones. No lo distribuyas a los alumnos.</p><p><a href="/respaldo">Descargar respaldo completo</a></p><p class="tiny">Contiene datos privados, cuentas, avance y certificados. Guárdalo en un lugar seguro.</p>'+
    btn('cleanup','Revisar archivos sin uso')+'</details>'+
    '<details id="remoteState"><summary>Estado del servidor</summary><p id="remoteInfo" role="status"></p></details>')
  $('program29').onclick=program29
  $('chapters29').onclick=chaptersAdmin29
  $('opinions29').onclick=opinionsAdmin29
  $('remoteState').ontoggle=async event=>{
    if(!event.target.open)return
    const info=$('remoteInfo')
    info.textContent='Comprobando conexión…'
    try{
      const state=await post('/estado')
      let detail=document.querySelector('#index .vs small').textContent+' · '+state.mode
      if(state.used!==null){
        detail+=' · '+(state.used/1e9).toFixed(2)+' GB de archivos'
        const stamp=state.last
        if(stamp){
          const iso=stamp.replace(/^(....)(..)(..)-(..)(..)(..)$/, '$1-$2-$3T$4:$5:$6Z')
          detail+=' · Última copia de datos en R2 el '+new Date(iso).toLocaleString('es-PE',{timeZone:'America/Lima'})+' (Lima)'
        }else detail+=' · Primera copia de datos pendiente'
      }
      info.textContent=detail
    }catch(e){info.textContent='No se pudo verificar el servidor. Revisa la conexión y el respaldo.'}
  }
  if($('publish'))$('publish').onclick=async()=>{
    const version=course.version
    const {impact}=await post('/impacto',{version})
    if(impact.length){
      const lines=impact.map(x=>x.name+' · '+x.action+' · '+x.count+(x.count===1?' alumno':' alumnos'))
      if(!confirm('Antes de publicar\n\n'+lines.join('\n')+'\n\nLos certificados históricos se conservan. ¿Publicar estos cambios?'))return
    }
    await change('/publicar',{version,confirm:impact})
  }
  if($('resume'))$('resume').onclick=()=>change('/mostrar')
  if($('hideCourse'))$('hideCourse').onclick=async()=>{
    if(confirm('¿Retirar el acceso al curso sin publicar los cambios?'))await change('/ocultar')
  }
  $('cleanup').onclick=async()=>{
    const info=await post('/espacio')
    if(!info.files.length)return alert('No hay archivos sin uso.')
    const size=(info.size/1048576).toFixed(2)
    if(confirm('¿Eliminar definitivamente '+info.files.length+' archivos sin uso ('+size+' MB)? Se conservan el borrador y la última publicación.')){
      const result=await post('/limpiar',{confirm:info.files})
      alert('Limpieza terminada.'+(result.skipped?' Archivos en uso sin eliminar: '+result.skipped+'. Inténtalo más tarde.':''))
    }
  }
  $('learners').onclick=report
  $('rename').onclick=()=>editor(false)
  $('newLesson').hidden=!canAdd291()
  $('newLesson').onclick=()=>editor(true)
  course.items.forEach((lesson,i)=>{
    for(let [key,delta] of [['up',-1],['down',1]])if($(key+i))$(key+i).onclick=async()=>{
      await change('/mover',{...link(lesson),delta});manage()}
    $('del'+i).disabled=course.items.length===1
    $('del'+i).onclick=async()=>{
      if(confirm('¿Eliminar «'+lesson.name+'» y su avance?')){
        await change('/eliminar',link(lesson));
        manage()}}
  })
}
$('edit').onclick=manage
$('add').onclick=()=>{if(drawer())toggle(false);
  editor(true)}

function grantButtons(l,i,j){
  let html=''
  if(l.tries>=l.maxTries&&!l.passed)html+=btn('quizGrant'+i+'-'+j,l.chapterTest?'Dar 1 intento de test':'Dar 1 intento de cuestionario')
  if(l.story?.official&&!l.casePassed&&!l.story.remaining)html+=btn('caseGrant'+i+'-'+j,'Dar 1 intento de simulador')
  return html?'<div class="actions">'+html+'</div>':''
}
function contactFields(r={}){
  return field('Teléfono · opcional','phone',r.phone||'','tel')+
    '<small>Celular peruano de 9 dígitos o número con código de país. Solo lo ve administración.</small>'+
    '<label class="opt283"><input name="allowWhatsapp" type="checkbox" '+(r.allowed?'checked':'')+'> El alumno autorizó el contacto por WhatsApp</label>'
}
function editStudent(r,back){
  const existing=!!r
  modal(existing?'Editar datos':'Crear acceso de alumno',
    (existing?'<p>Usuario · '+esc(r.u)+'</p>':field('Usuario sin espacios','user','','text',true))+
    field('Nombre para el certificado','name',r?.name||'','text',true)+
    (existing?'':field('Clave de al menos 10 caracteres','pwd','','password',true))+
    contactFields(r||{})+(r?.history.length?
      '<label class="opt283"><input name="certificates" type="checkbox"> Corregir también el nombre en los certificados emitidos ('+r.history.length+')</label>'+
      '<p class="tiny">Se conservan fecha, código y estado. Un PDF anterior debe descargarse otra vez. Deja la casilla libre para conservar los nombres históricos.</p>':'')+
    btn('cancelStudent','Volver al informe'),existing?'Guardar datos':'Crear acceso')
  $('cancelStudent').onclick=()=>back()
  const form=$('form')
  form.elements.phone.oninput=()=>{form.elements.allowWhatsapp.checked=false}
  submit(async f=>{
    const body={name:f.get('name'),phone:f.get('phone'),allowWhatsapp:f.has('allowWhatsapp')}
    if(existing){
      Object.assign(body,{user:r.u,revision:r.revision,certificates:f.has('certificates')})
      if(body.certificates&&!confirm('¿Actualizar el nombre en los certificados de '+r.u+' a «'+body.name.trim()+'»?'))return
    }else Object.assign(body,{user:f.get('user'),pwd:f.get('pwd')})
    const result=await post(existing?'/editar-alumno':'/alta',body)
    await back()
    notifyUser(existing?(result.updated?'Certificados corregidos · '+result.updated:'Datos guardados.'):'Acceso creado.')
  })
}
function deleteStudent(r,back){
  modal('Eliminar alumno','<p><b>'+esc(r.name)+'</b> · '+esc(r.u)+'</p>'+
    '<p>Se eliminarán la cuenta, el teléfono, las sesiones, el avance, los datos personales, las evaluaciones, la ayuda y las encuestas.</p>'+
    '<p>Certificados que dejarán de verificarse · <b>'+r.history.length+'</b>. Los PDF y Excel descargados no cambian.</p>'+
    '<p class="tiny">Se conservará una marca de baja para impedir que una restauración recupere la cuenta. El usuario no podrá reutilizarse. Las copias anteriores pueden contener datos hasta su rotación. Para interrumpir el acceso temporalmente usa Suspender.</p>'+
    field('Escribe '+esc(r.u)+' para confirmar','confirm','','text',true)+
    '<label class="opt283"><input type="checkbox" name="erase" required> Entiendo que esta eliminación es definitiva.</label>'+
    btn('cancelStudent','Cancelar'),'Eliminar definitivamente')
  $('save').className='outline danger'
  $('cancelStudent').onclick=()=>back()
  submit(async f=>{
    if(f.get('confirm')!==r.u)throw Error('Escribe el usuario exactamente como aparece arriba.')
    await post('/eliminar-alumno',{user:r.u,confirm:f.get('confirm'),revision:r.revision,certCount:r.history.length,erase:f.has('erase')})
    await back()
    notifyUser('Cuenta eliminada. Los certificados ya no se pueden verificar.')
  })
}
function followUp(r){
  const greeting='Hola, '+r.name.split(/\s+/)[0]+'. '
  const body=r.following==='Sin iniciar'?'¿Necesitas ayuda para empezar el curso?':
    r.following==='Sin intentos'?'¿Te ayudo a retomar la evaluación?':
    r.following==='Completado'?'¡Felicitaciones por completar el curso!':
    'Llevas un '+r.overall+' % del curso. ¿Hay algo en lo que pueda ayudarte para continuar?'
  window.open('https://wa.me/'+r.phone+'?text='+encodeURIComponent(greeting+body),'_blank','noopener,noreferrer')
}
function pupilSummary(r,i){
  const age=r.notStartedDays
  const stamp=r.days==null?(age==null?(r.lastStudy==='Sin iniciar'?r.u:r.lastStudy):age===0?'Acceso hace menos de 24 h':'Acceso hace '+age+(age===1?' día':' días')):
    r.following==='Completado'?'Último avance · '+r.lastStudy:r.days===0?'Avance en las últimas 24 h':'Sin avanzar hace '+r.days+(r.days===1?' día':' días')
  return '<details class="pupil283" id="pupil'+i+'"><summary><span class="who283"><b>'+esc(r.name)+'</b><small>'+esc(stamp)+'</small></span>'+
    '<span class="pct283">'+r.overall+' %</span><span class="flag283">'+esc(r.following)+'</span></summary>'+
    '<p>'+esc(r.u)+' · '+lessonCount(r.items.filter(done).length,r.items.length,true)+(r.feedback?' · Opinión '+opinions29[r.feedback.rating-1]:'')+(r.rating?' · Encuesta '+r.rating+'/5':'')+
    (r.events.some(e=>e.kind==='Ayuda')?' · Ayuda solicitada':'')+'</p>'+
    '<p class="tiny">Último avance · '+esc(r.lastStudy)+(r.days==null?'':' Lima')+
    (r.phone?' · +'+esc(r.phone)+(r.allowed?'':' · Sin permiso de contacto'):'')+'</p>'+
    (r.nextStep?'<p><b>Pendiente</b> · '+esc(r.nextStep)+'</p>':'')+
    '<div class="actions">'+btn('profile'+i,'Editar datos')+
    (r.phone&&r.allowed&&r.active?btn('contact'+i,'Abrir WhatsApp'):'')+'</div>'
}
function filters283(rows,state){
  const clean=s=>s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  const q=$('findPupil'),status=$('followFilter'),range=$('progressFilter')
  q.value=state.query||''
  status.value=state.status||''
  range.value=state.range||''
  function apply(){
    Object.assign(state,{query:q.value,status:status.value,range:range.value})
    let n=0
    rows.forEach((r,i)=>{
      const ok=(!status.value||(status.value==='late'?r.late:status.value==='help'?r.events.some(e=>e.kind==='Ayuda'):r.following===status.value))&&
        clean(r.name+' '+r.u).includes(clean(q.value))&&
        (!range.value||({zero:r.overall===0,low:r.overall>0&&r.overall<50,high:r.overall>=50&&r.overall<100,all:r.overall===100})[range.value])
      $('pupil'+i).hidden=!ok
      if(ok)n++
    })
    $('pupilCount').textContent=n?n+' de '+rows.length+' alumnos':rows.length?'Ningún alumno coincide con los filtros.':'Todavía no hay alumnos.'
  }
  q.oninput=status.onchange=range.onchange=apply
  q.onkeydown=e=>{if(e.key==='Enter')e.preventDefault()}
  $('clearSearch').onclick=()=>{q.value=status.value=range.value='';apply();q.focus()}
  apply()
}
async function report(state={}){
  if(state instanceof Event)state={}
  const rows=await post('/reporte')
  const again=()=>report(state)
  modal('Alumnos y avance','<section id="students283"><div class="actions studentTop283">'+btn('createStudent','Crear acceso de alumno','primary')+
    '<a href="/avance.xlsx" download>Excel de todos los alumnos</a></div>'+
    '<div class="filters283"><label>Buscar<input id="findPupil" type="search" placeholder="Nombre o usuario"></label>'+
    '<label>Seguimiento<select id="followFilter"><option value="">Todos</option><option value="late">7 días o más</option><option value="help">Pidió ayuda</option>'+
    ['Sin iniciar','En curso','Sin intentos','En revisión','Completado','Suspendido'].map(k=>'<option>'+k+'</option>').join('')+'</select></label>'+
    '<label>Avance<select id="progressFilter"><option value="">Todos</option><option value="zero">0 %</option><option value="low">1–49 %</option><option value="high">50–99 %</option><option value="all">100 %</option></select></label></div>'+
    '<div class="row"><span id="pupilCount" role="status"></span>'+btn('clearSearch','Limpiar filtros','textBtn push')+'</div>'+
    '<p class="tiny">El porcentaje mide el avance por actividades, incluido el video parcial. «7 días o más» incluye a quienes no empezaron y a quienes dejaron de avanzar. WhatsApp abre un borrador.</p>'+
    rows.map((r,i)=>pupilSummary(r,i)+
    (r.events||[]).map(e=>'<p class="tiny"><b>'+escapeHtml(e.kind)+'</b> · '+escapeHtml(e.lesson)+' · '+escapeHtml(e.result)+' · '+escapeHtml(e.stamp)+' Lima</p>').join('')+r.items.map((lesson,j)=>'<p class="tiny"><b>'+escapeHtml(lesson.name)+'</b> · '+

    lesson.percent+' % visto'+(lesson.chapterTest?' · Test de '+esc(lesson.chapter):'')+(lesson.score==null?'':' · Nota '+String(lesson.score).replace('.',',')+
    ' % · '+lesson.tries+'/'+lesson.maxTries+' intentos')+
    (lesson.firstQuiz!=null?' · Primera nota '+lesson.firstQuiz+' %':'')+
    (lesson.story?.waiting?' · Simulador pendiente de revisión':'')+
    (lesson.story&&!lesson.story.waiting?' · Simulador '+lesson.story.used+' de '+lesson.story.limit+' intentos':'')+
    (lesson.story?.first?' · Primer simulador · '+lesson.story.first:'')+
    (lesson.story?.official?' · Vigente · '+lesson.story.official:'')+
    (lesson.done?' · Completada':'')+'</p>'+
    (lesson.scores?.length?'<p class="tiny">Notas por intento · '+lesson.scores.map(x=>x.attempt+' → '+x.score+' %').join(' · ')+'</p>':'')+
    (lesson.story?.leadership?'<p class="tiny">Decide · '+esc(lesson.story.leadership.ending)+' · '+lesson.story.leadership.total+'/12<br>'+lesson.story.leadership.labels.map((v,k)=>['Autonomía','Comunicación','Servicio'][k]+' · '+esc(v)).join(' / ')+'</p>':'')+
    grantButtons(lesson,i,j)).join('')+r.log.map(entry=>'<p class="tiny">'+
    escapeHtml(entry.lesson)+' · '+escapeHtml(entry.stamp)+' Lima · '+escapeHtml(entry.kind)+
    ' · '+'<span class="entry">'+escapeHtml(entry.result)+'</span></p>').join('')+r.history.map(h=>'<p><a target="_blank" rel="noopener" href="/verificar#'+
    h.code+'">'+(h.code===r.code?'Certificado actual':'Certificado anterior')+' · '+
    escapeHtml(h.issued)+' · '+escapeHtml(h.title)+' · '+esc(h.name)+' · '+escapeHtml(h.code.slice(-9))+(h.revoked?' · Anulado':'')+
    '</a> '+btn('revoke-'+h.code,h.revoked?'Restaurar':'Anular')+'</p>').join('')+'<div class="actions">'+btn('active'+i,r.active?'Suspender acceso':'Activar')+
    btn('pwd'+i,'Cambiar clave')+btn('erase'+i,'Eliminar alumno','textBtn danger')+
    '</div></details>').join('')+'</section>'+btn('return','Volver'))
  $('return').onclick=manage
  filters283(rows,state)
  $('createStudent').onclick=()=>editStudent(null,()=>report())
  rows.forEach((r,i)=>{
    $('profile'+i).onclick=()=>editStudent(r,again)
    $('erase'+i).onclick=()=>deleteStudent(r,again)
    if($('contact'+i))$('contact'+i).onclick=()=>followUp(r)
    for(const h of r.history)$('revoke-'+h.code).onclick=async()=>{
      if(!confirm(h.revoked?'¿Restaurar el certificado de '+r.name+'?':'¿Anular el certificado de '+r.name+'? Quien consulte el código verá que está anulado. Podrás restaurarlo.'))return
      await post('/anular',{code:h.code,revoked:!h.revoked})
      await again()
      notifyUser(h.revoked?'Certificado restaurado.':'Certificado anulado.')
    }
    $('pwd'+i).onclick=()=>{
      modal('Cambiar clave de alumno','<p>'+escapeHtml(r.name)+' · '+escapeHtml(r.u)+'</p>'+
        field('Nueva clave (mínimo 10 caracteres)','pwd','','password',true)+
        field('Repetir clave','again','','password',true)+
        '<p>Se cerrarán las sesiones de este alumno. Su avance se conservará.</p>','Guardar')
      submit(async f=>{
        if(f.get('pwd')!==f.get('again'))throw Error('Las claves no coinciden.')
        await post('/clave-alumno',{user:r.u,pwd:f.get('pwd')})
        await again()
        notifyUser('Clave del alumno actualizada.')
      })
    }
    $('active'+i).onclick=async()=>{await post('/acceso',{user:r.u});
      await again()}
    r.items.forEach((l,j)=>{
      for(const activity of ['quiz','case']){
        const control=$(activity+'Grant'+i+'-'+j)
        if(!control)continue
        control.onclick=async()=>{
          const title=activity==='case'?'simulador':'cuestionario'
          if(!confirm('¿Dar a '+r.name+' un intento adicional del '+title+' de «'+l.name+'»? Se conservan sus resultados y las demás actividades.'))return
          control.disabled=true
          try{
            await post('/reiniciar',{...link(l),activity,user:r.u,count:activity==='case'?l.story.count:l.tries})
            await again()
            notifyUser('Intento autorizado. El alumno puede actualizar la lección.')
          }finally{control.disabled=false}
        }
      }
    })
  })
}

function addQuestion(data={},guide={}){
  const box=document.createElement('fieldset')
  box.className='quiz'
  box.innerHTML='<legend>Pregunta</legend>'+field('Enunciado','q',data.q,'text',true)+
    field('Opciones, una por línea (4 en el test de capítulo)','options',data.o?.join('\n'),'area',true)+
    '<label class="field">Número de la opción correcta<input name="right" type="number" min="1" max="6" required value="'+
    ((data.right??0)+1)+'"></label>'+field('Explicación al aprobar o agotar intentos','why',data.why)+
    field('Pista sin revelar la respuesta','hint',guide.hint)+field('Repasar desde (min:seg)','reviewAt',guide.at>=0?time(guide.at):'')+
    '<button type="button" class="danger">Quitar pregunta</button>'
  box.querySelector('button').onclick=()=>box.remove()
  $('quizList').append(box)
}

function settings(lesson){
  const number=(title,key,value,max)=>'<label class="field">'+title+
    '<input name="'+key+'" required type="number" min="1" max="'+max+'" value="'+value+'"></label>'
  return '<details><summary>Requisitos de aprobación</summary>'+
    number('Video visto (%)','watchMin',lesson.watchMin??90,100)+
    number('Intentos del cuestionario','maxTries',lesson.maxTries??3,10)+
    number('Intentos del simulador (1 a 10)','caseMax',lesson.caseMax??3,10)+
    '<p class="tiny">Cada recorrido evaluado consume un intento al llegar a un final. Practicar sin nota conserva el resultado.</p>'+
    '<label class="field">Nota mínima del cuestionario (%)<input type="number" min="1" max="100" name="quizMin" placeholder="Automática" value="'+(lesson.quizMin||'')+'"></label>'+
    '<p class="tiny">En blanco se aplica 70 %, salvo 2 aciertos de 3. Si escribes 70, se exige 70 % exacto o más.</p></details>'
}

function editor(add){
  let lesson=add?{chapter:currentLesson().chapter,name:'Lección '+(course.items.length+1),quiz:[],case:[]}:currentLesson()
  const file=(k,label,accept,existing)=>'<label class="field">'+label+'<input name="'+k+'" type="file" '+(accept?'accept="'+accept+'"':'')+'></label>'+(existing?'<label><input type="checkbox" name="remove_'+k+'"> Quitar '+escapeHtml(existing)+'</label>':'')
  modal(add?'Añadir lección':'Editar curso y lección',field('Nombre del curso','title',course.name,'text',true)+
    field('Capítulo','chapter',lesson.chapter,'text',true)+field('Título de la lección','name',lesson.name,'text',true)+
    field('Resumen','desc',lesson.desc,'area')+
    '<label><input type="checkbox" name="intro" '+(lesson.intro?'checked':'')+'> Bienvenida sin test · capítulo inicial de una sola lección</label>'+
    '<details><summary>Portada e ideas clave</summary>'+
    file('cover','Portada vertical','image/jpeg,image/webp,image/png',coverUrl(lesson)?'portada actual':'')+
    field('Hasta 3 ideas clave, una por línea. Ejemplo 0:25 Describe el hecho','ideas',lesson.ideas,'area')+
    '</details>'+settings(lesson)+'<details '+(tab===1||tab===3?'open':'')+
    '><summary>Transcripción y recurso</summary><p class="tiny">Para subtítulos sincronizados, empieza cada línea con minutos y segundos. Incluye los sonidos necesarios para entender la lección.</p>'+field('Una frase por línea con tiempo, por ejemplo 00:05 Hola','text',lesson.text,'area')+
    file('attachment','Archivo descargable','',''+(lesson.resource||''))+'</details><details '+
    (tab===2?'open':'')+'><summary>Test del capítulo · '+lesson.quiz.length+'</summary><label><input type="checkbox" name="chapterTest" '+(lesson.chapterTest?'checked':'')+'> Evaluar todo el capítulo</label><p class="tiny">Añade 3 preguntas a la última lección, cada una con 4 opciones y una explicación. El alumno verá el test por separado y lo abrirá al completar todos los videos del capítulo.</p><p class="tiny">Configura la nota y los intentos en Requisitos de aprobación. Editar solo una explicación conserva las notas. Cambiar preguntas, opciones, respuestas correctas o nota mínima reinicia el cuestionario al publicar.</p><div id="quizList"></div>'+
    btn('moreQ','Añadir pregunta')+'</details><details '+(tab===4?'open':'')+'><summary>Simulador final</summary>'+
    '<label><input type="checkbox" name="week21" '+(lesson.week21?'checked':'')+'> Tu primera semana como jefe · DOV 2.1</label>'+
    '<div id="adaptiveInfo21"><p>6 decisiones, 3 alternativas adaptativas y 5 desenlaces. Se requieren las tres competencias y 8 puntos de 12. Cada recorrido evaluado consume un intento al terminar.</p><p class="tiny">Guion incluido. Para probarlo, guarda el borrador y abre Simulador final. Cambiar el tipo de simulador sustituye las escenas del borrador y reinicia sus resultados al publicar.</p></div>'+
    '<label><input name="finalCase" type="checkbox" '+(lesson.finalCase?'checked':'')+'> Simulador final del curso. Solo en la última lección.</label>'+
    '<div id="classicEditor21"><p class="tiny">En cada ruta, crea 3 decisiones con 4 opciones por escena. Indica quién decide y qué problema enfrenta. Conecta cada escena con al menos dos destinos. La tercera decisión lleva a un resultado. En la consecuencia final, escribe el resultado en la primera línea y qué mejorar en la siguiente. Puedes corregir las consecuencias sin reiniciar los recorridos. Cambiar escenas, opciones o destinos reinicia el simulador.</p><div id="caseList"></div>'+
    btn('map291','Crear estructura de 3 decisiones')+btn('moreC','Añadir escena')+'<p class="tiny">El archivo HTML es solo para ensayar. Si lo adjuntas, configura las decisiones del simulador.</p>'+
    file('sim','Práctica HTML adicional','.html,.htm',lesson.sim?'simulador':'')+'</div>'+
    '</details><p class="tiny">Guardar crea un borrador sin interrumpir a los alumnos. El video se carga desde el reproductor.</p>','Guardar')
  lesson.quiz.forEach((q,i)=>addQuestion(q,lesson.guides?.[i]))
  $('moreQ').onclick=()=>addQuestion()
  const readStory=storyEditor(lesson.steps||[])
  guardEditor()
  configureWeek21(lesson)

  submit(async f=>{
    const val=(e,k)=>e.querySelector('[name="'+k+'"]').value.trim()
    let quiz=Array.from(document.querySelectorAll('fieldset.quiz'),e=>({q:val(e,'q'),o:val(e,'options').split('\n').map(x=>x.trim()),right:+val(e,'right')-1,why:val(e,'why')}))
    const body={version:course.version,...link(lesson),quiz,week21:f.has('week21'),steps:f.has('week21')?[]:readStory(),
      watchMin:Number(f.get('watchMin')),caseMax:Number(f.get('caseMax')),maxTries:Number(f.get('maxTries')),quizMin:Number(f.get('quizMin'))}
    for(let k of ['title','chapter','name','desc','text','remove_attachment','remove_sim'])body[k]=f.get(k)
    for(let k of ['attachment','sim'])if(f.get(k).size>50*1024**2)throw Error('El máximo por archivo es 50 MB.')
    body.intro=f.has('intro')
    body.chapterTest=f.has('chapterTest')
    body.finalCase=body.week21||!!f.get('finalCase')
    if(body.week21){
      if(lesson.id&&lesson.id!==course.items.at(-1).id)throw Error('Activa el simulador en la última lección del curso.')
      if(lesson.sim)body.remove_sim=true
    }
    body.ideas=f.get('ideas').trim()
    if(f.get('cover').size)body.cover=await readCover(f.get('cover'))
    else if(f.get('remove_cover'))body.cover=''
    body.guides=Array.from(document.querySelectorAll('fieldset.quiz'),e=>{
      const t=val(e,'reviewAt'),m=t.match(/^(\d{1,4}):([0-5]\d)$/)
      if(t&&!m)throw Error('Escribe el minuto de repaso como 1:10.')
      return {hint:val(e,'hint'),at:t?60*Number(m[1])+Number(m[2]):-1}
    })
    if(course.structured&&body.chapterTest){
      if(quiz.length!==3||quiz.some(q=>q.o.length!==4||q.o.some(o=>!o)||!q.why))throw Error('Escribe 3 preguntas con 4 opciones y una explicación en cada una.')
    }
    if(course.structured&&body.steps.some(step=>step.options.length!==4))throw Error('Cada escena del simulador requiere 4 alternativas.')
    const r=await post('/editar',body)
    try{
      for(let k of ['attachment','sim'])if(f.get(k).size&&!(k==='sim'&&body.week21)){
        let c=await post('/aula'),a=c.items.find(x=>x.id===r.id)
        await sendParts(k,a,f.get(k))
      }
    }finally{await load(r.id)}
    notifyUser('Borrador guardado. Publica desde Gestionar.')
  })
}

async function sendParts(kind,lesson,file){
  const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
  const step=1024*1024
  for(let offset=0;offset<file.size;offset+=step){
    const part=new File([file.slice(offset,offset+step)],file.name)
    const path=['','parte',kind,lesson.id,lesson.rev,offset,file.size,id].join('/')
    await post(path,{},part)
  }
}

async function checkPortrait(file){
  if(!/\.mp4$/i.test(file.name))throw Error('Selecciona un archivo MP4 vertical.')
  const probe=document.createElement('video'),url=URL.createObjectURL(file)
  let timeout
  try{
    await new Promise((resolve,reject)=>{
      const invalid=()=>reject(Error('No se pudo leer el video. Usa un MP4 vertical compatible con el navegador.'))
      probe.preload='metadata'
      probe.onloadedmetadata=()=>probe.videoWidth&&probe.videoHeight?resolve():invalid()
      probe.onerror=invalid
      timeout=setTimeout(invalid,15000)
      probe.src=url
    })
    if(probe.videoHeight<=probe.videoWidth)throw Error('El video mide '+probe.videoWidth+' × '+probe.videoHeight+' px. Elige un MP4 vertical, por ejemplo, de 1080 × 1920 px.')
  }finally{
    clearTimeout(timeout)
    probe.onerror=probe.onloadedmetadata=null
    probe.removeAttribute('src')
    probe.load()
    URL.revokeObjectURL(url)
  }
}
let checkingVideo=false
async function upload(f){
  if(!f||!course.admin)return
  let lesson=currentLesson()
  if(checkingVideo||dialogBox.open)return
  checkingVideo=true
  try{await checkPortrait(f)}
  catch(e){fail(e);return}
  finally{checkingVideo=false}
  if(lesson!==currentLesson()||dialogBox.open)return
  if(lesson.duration&&!confirm('¿Reemplazar el video? Al publicar se reiniciará solo el avance de reproducción.'))return
  videoPlayer.pause();
  await queue
  modal('Cargando video','<p>'+escapeHtml(f.name)+'</p><progress style="width:100%"></progress><p>Espera hasta que termine la carga.</p>')
  try{
    if(course.directUpload){
      const key=link(lesson)
      const auth=await post('/video/iniciar',{...key,size:f.size})
      const status=dialogBox.querySelector('progress')
      await new Promise((resolve,reject)=>{
        const request=new XMLHttpRequest()
        request.open('PUT',auth.url)
        request.setRequestHeader('Content-Type','video/mp4')
        request.timeout=900000
        request.upload.onprogress=e=>{if(e.lengthComputable){status.max=e.total;status.value=e.loaded}}
        request.onerror=request.ontimeout=()=>reject(Error('No se pudo cargar el video. Revisa internet y el permiso CORS de R2.'))
        request.onload=()=>request.status>=200&&request.status<300?resolve():reject(Error('R2 rechazó el archivo. Vuelve a seleccionarlo.'))
        request.send(f)
      })
      status.removeAttribute('value')
      status.nextElementSibling.textContent='Verificando el MP4…'
      await post('/video/confirmar',{...key,ticket:auth.ticket})
    }else await post('/subir/video/'+lesson.id+'/'+lesson.rev,{},f);
    await load(lesson.id);
    notifyUser('Video guardado. Publica desde Gestionar.')}
  catch(e){dialogBox.close();
    fail(e)}
}
$('pick').onclick=$('change').onclick=()=>$('file').click()
$('file').onchange=e=>{upload(e.target.files[0]);
  e.target.value=''}
$('stage').ondragover=e=>e.preventDefault()
$('stage').ondrop=e=>{e.preventDefault();
  upload(e.dataTransfer.files[0])}
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})

// Navegación del alumno. Todas las vistas se generan a partir del curso publicado.
const esc=escapeHtml
$('lineTabs').insertAdjacentHTML('afterbegin','<button id="closeSheet" aria-label="Cerrar panel">'+icon('x')+'</button>')
$('stage').insertAdjacentHTML('beforeend','<div id="classTitle28"></div>')
function closeSheet(){
  $('wrap').classList.remove('sheet28')
  $('stage').scrollIntoView({block:'nearest'})
}
$('closeSheet').onclick=closeSheet
videoPlayer.addEventListener('play',closeSheetIfOpen)
function closeSheetIfOpen(){if($('wrap').classList.contains('sheet28'))closeSheet()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialogBox.open&&!$('info').open)closeSheetIfOpen()})
const sections={home:['home','Inicio'],classes:['list','Mis cursos'],library:['bookmark','Mis recursos'],progress:['chart','Mi avance'],certs:['seal','Mis certificados']}
const hub=$('hub')
$('brand').insertAdjacentHTML('beforebegin','<button id="backHome" class="learner" aria-label="Inicio">'+icon('home')+'</button>')
$('backHome').onclick=()=>page('home')
$('brand').onclick=()=>{if(course&&!course.admin)page('home')}
$('dock').innerHTML=Object.entries(sections).map(([k,[i,t]])=>'<button data-page="'+k+'" data-nombre="'+t+'">'+icon(i)+t+'</button>').join('')
for(const button of $('dock').children)button.onclick=()=>page(button.dataset.page)
$('dock').insertAdjacentHTML('beforeend','<button id="ayuda15" data-nombre="Ayuda">'+icon('help')+'Ayuda</button>')
$('ayuda15').onclick=()=>showInfo(false)
function markNav(view){
  for(const b of $('dock').querySelectorAll('[data-page]'))b.setAttribute('aria-current',b.dataset.page===view?'page':'false')
}
function showClass(){
  hub.hidden=true;hub.replaceChildren();main.hidden=false;markNav('classes')
}
const finalReady=l=>!l.finalCase||course.items.every(v=>v===l?videoReady(v)&&(!v.quiz.length||v.passed):done(v))
const actionableLesson=l=>!done(l)&&(pendingStep(l)===0||pendingStep(l)===2&&l.tries<l.maxTries||
  pendingStep(l)===4&&finalReady(l)&&!l.story.waiting&&(!l.story.end||l.story.remaining))
function goal(){
  const cur=currentLesson()
  const next=actionableLesson(cur)?cur:course.items.find(actionableLesson)||course.items.find(l=>!done(l)&&(!l.finalCase||finalReady(l)))||course.items.find(l=>!done(l))
  return next?.chapterTest&&missing29(next)>=0?missing29(next):next?course.items.indexOf(next):-1
}
function continueCourse(){
  const i=goal()
  if(i<0){award();return}
  visit(i,Math.max(0,pendingStep(course.items[i])))
}
function continueLabel(){
  const i=goal(),l=course.items[i]
  if(!l)return course.issued?'Ver mi certificado':'Obtener certificado'
  if(pendingStep(l)===2)return l.tries>=l.maxTries?'Revisar intentos':l.chapterTest?'Ir al test del capítulo':'Ir al cuestionario'
  if(pendingStep(l)===4)return l.finalCase?'Ir al simulador final':'Ir al simulador'
  return (l.pos>0&&l.pos<l.duration-.4||i>0?'Continuar':'Empezar')
}
function validCover(src){return !!src&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+=*$/.test(src)}
function coverUrl(l){
  if(typeof l.coverFile==='string'&&/^c\d+$/.test(l.coverFile))return 'archivo/'+l.coverFile+'.jpg'
  return validCover(l.cover)?l.cover:''
}
function cover(l,i){
  const url=coverUrl(l),src=url?'<img alt="" loading="lazy" src="'+url+'">':'<strong>'+String(i+1).padStart(2,'0')+'</strong>'
  return '<button class="poster" data-class="'+i+'">'+src+'<span>'+esc(l.name)+'<small>'+icon('play')+' Lección '+(i+1)+' · '+time(l.duration)+'</small></span></button>'
}
function bar(v,n=100){return '<progress value="'+v+'" max="'+n+'" aria-label="'+v+' de '+n+'"></progress>'}
// Una sola fuente para el índice, el avance y los requisitos.
function chapters29(){
  const result=[]
  course.items.forEach((l,i)=>{
    if(result.at(-1)?.name.trim().toLowerCase()!==l.chapter.trim().toLowerCase())result.push({name:l.chapter,ids:[]})
    result.at(-1).ids.push(i)
  })
  return result
}
function missing29(l){
  return course.items.findIndex(v=>v.chapter.trim().toLowerCase()===l.chapter.trim().toLowerCase()&&!videoReady(v))
}
function bookmark29(i){
  const l=course.items[i],title=l.saved?'Quitar de Mis recursos':'Guardar en Mis recursos'
  return `<button class="bookmark29" data-star="${i}" aria-label="${title} · ${esc(l.name)}" aria-pressed="${!!l.saved}" title="${title}">${icon('bookmark')}</button>`
}
function simulatorRow291(l,i){
  const status=l.week21&&l.story.phase==='report'?(l.casePassed?'Aprobado · Ver informe':'Ver informe y opciones'):l.week21&&['end','effect','decision'].includes(l.story.phase)?'Continuar recorrido':l.casePassed?'Aprobado':l.story.waiting?'En revisión':!finalReady(l)?'Completa los videos y los tests':l.story.remaining===0?'Sin intentos':l.story.turn&&!l.story.end?'En curso':'Obligatorio'
  return '<div class="unit29 simulator291"><button class="lesson" data-go="'+i+'" data-k="4">'+icon(l.casePassed?'tick':'bag')+'<span>'+(l.week21?'Simulador final · Tu primera semana como jefe':l.finalCase?'Simulador final':'Simulador')+'<small>'+status+'</small></span></button></div>'
}
function finalRow291(){
  const i=course.items.length-1,l=course.items[i]
  return l?.finalCase&&l.story?simulatorRow291(l,i):''
}
function rows29(ids,onlyVideo=false){
  return ids.map(i=>{
    const l=course.items[i]
    const row=(k,t,ic,ok,label)=>`<div class="unit29"><button class="lesson" data-go="${i}" data-k="${k}">${icon(ok?'tick':ic)}<span>${esc(t)}<small ${k?'':'data-stamp="'+i+'"'}>${esc(label)}</small></span></button>${k?'':bookmark29(i)}</div>`
    return row(0,l.name,'play',videoReady(l),stamp(l))+
      (!onlyVideo&&l.quiz.length?row(2,l.chapterTest?'Test del capítulo':'Cuestionario','quiz',l.passed,l.quiz.length+(l.quiz.length>1?' preguntas':' pregunta')+(l.passed?' · Aprobado':l.chapterTest&&missing29(l)>=0?' · Faltan videos':l.tries?' · '+Math.max(l.maxTries-l.tries,0)+' intentos disponibles':' · Pendiente')):'')+
      (!onlyVideo&&l.story&&(!l.finalCase||i!==course.items.length-1)?simulatorRow291(l,i):'')
  }).join('')
}
function wire29(root){
  for(const b of root.querySelectorAll('[data-go]'))b.onclick=()=>{
    const i=+b.dataset.go,k=+b.dataset.k||0
    if(k===4&&!finalReady(course.items[i])){
      notifyUser('Completa los videos y aprueba los tests antes de iniciar el simulador.')
      return
    }
    visit(i,k)
  }
  for(const b of root.querySelectorAll('[data-star]'))b.onclick=async()=>{
    const l=course.items[+b.dataset.star]
    b.disabled=true
    try{
      await notebook(l,{op:'guardar',saved:!l.saved})
      if(l===currentLesson()){
        $('pin').setAttribute('aria-pressed',String(l.saved))
        $('pin').title=l.saved?'Quitar de guardados':'Guardar lección'
        $('pin').setAttribute('aria-label',$('pin').title)
      }
      studentSide()
      if(!hub.hidden)page(hub.dataset.view,true)
    }finally{b.disabled=false}
  }
}
function chapterLabel291(name,ids){
  const n=ids.filter(i=>videoReady(course.items[i])).length
  const test=ids.some(i=>course.items[i].quiz.length&&!course.items[i].passed)
  return '<span class="chapterName291">'+esc(name)+'</span><span class="videoCount291">'+(n<ids.length?n+' de '+ids.length:test?'Falta el test':'Completo')+'</span>'
}
function studentSide(){lista10()}
function attachmentLink29(l,index){
  if(!l.attachment)return ''
  const detail=Number.isInteger(index)?'<small>Lección '+(index+1)+' · '+esc(l.name)+'</small>':''
  return '<button type="button" class="file29" data-hoja="'+esc(l.id)+'">'+icon('hoja30')+'<span>'+(detail?'':'Ver ')+esc((l.resource||'recurso').replace(/\.pdf$/,''))+detail+'</span></button>'
}
function about29(){
  const profile=course.linkedin||''
  const follow=/^https:\/\/(?:(?:www|[a-z]{2})\.)?linkedin\.com\/in\/[\w%\-]+\/?$/.test(profile)
  const list=course.items,tests=list.filter(l=>l.quiz.length).length
  const duration=list.reduce((a,l)=>a+(l.duration||0),0)
  const image=list.find(l=>l.id===course.portrait)
  const portrait=image&&coverUrl(image)
  const objectives=(course.objectives||'').split('\n').filter(Boolean)
  return `<div class="about29" >
    <h2>Sobre el curso</h2>
    <p class="tiny">${duration>=60?Math.round(duration/60)+' min':duration+' s'} de video · ${chapters29().filter(g=>!list[g.ids[0]].intro).length} cap. · ${list.length} videos · ${tests} test${tests===1?'':'s'}${list.some(l=>l.finalCase)?' · 1 simulador final':''}</p>
    <p>${esc(course.welcome)}</p>${objectives.length?'<h3>Qué aprenderás</h3><ul>'+objectives.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':''}
    <div class="teacher29">${portrait?'<img alt="" class="teacherPhoto29" src="'+portrait+'">':''}<div><small>Instructor</small><h3>${esc(course.teacher||'DOV Learning')}</h3>${esc(course.bio)}</div>
    ${follow?'<a class="outline follow29" target="_blank" rel="noopener noreferrer" href="'+esc(profile)+'">Perfil en LinkedIn</a>':''}</div>
    ${'<button class="outline requirements29">'+icon('seal')+' Ver requisitos del certificado</button>'}</div>`
}
const arte30=n=>'<img class="arte30" alt="" src="archivo/f'+n+'.jpg?v=77ea0c2cfe">'
// «Curso ficticio» va como etiqueta, fuera del título.
function titulo30(){const [t,e]=course.name.split(' · ');return esc(t)+(e?' <span class="et30">'+esc(e)+'</span>':'')}
function resumen30(final){
  const c=chapters29().filter(g=>!course.items[g.ids[0]].intro).length
  return c+' capítulos · '+course.items.length+' lecciones'+(final&&course.items.some(l=>l.finalCase)?' · 1 simulador final':'')
}
// Lista del curso: lo hecho, lo que toca y lo que falta.
function temario30(at,paso){
  const fila=(i,k,ok,t,nota,clase='')=>{
    const ya=i===at&&k===paso
    return '<button class="fila30'+(ya?' ya30':'')+clase+'" data-go="'+i+'" data-k="'+k+'"'+(ya?' aria-current="step"':'')+'><b aria-hidden="true">'+(ok?'✓':ya?'▶':'○')+
      '</b><span>'+(ok?'<span class="sr">Hecho. </span>':'')+t+'</span><i>'+nota+'</i></button>'
  }
  const leccion=(i,c)=>{const l=course.items[i];return fila(i,0,videoReady(l),(i+1)+'. '+esc(l.name),time(l.duration),c)}
  const test=i=>{const l=course.items[i];return fila(i,2,l.passed,'Test',l.passed?'Aprobado':l.tries?(l.tries<l.maxTries?'Quedan '+(l.maxTries-l.tries):'Sin intentos'):l.quiz.length+' preguntas')}
  let n=0
  const intro=[],caps=[]
  for(const {name,ids} of chapters29()){
    if(course.items[ids[0]].intro){intro.push(...ids.map(i=>leccion(i,' suelta30')));continue}
    caps.push('<section><h3><small>Capítulo '+(++n)+'</small>'+esc(name)+'</h3><ul>'+ids.map(i=>'<li>'+leccion(i)+'</li>'+(course.items[i].quiz.length?'<li>'+test(i)+'</li>':'')).join('')+'</ul></section>')
  }
  const u=course.items.length-1,f=course.items[u]
  return intro.join('')+'<div class="caps30">'+caps.join('')+'</div>'+(f.finalCase&&f.story?fila(u,4,f.casePassed,'<strong>Simulador final</strong> · Tu primera semana como jefe',f.casePassed?'Aprobado':'6 decisiones',' suelta30'):'')
}
function page(view,keepScroll=false){
  if(drawer())toggle(false)
  if(dialogBox.open)dialogBox.close()
  $('wrap').classList.remove('sheet28')
  videoPlayer.pause()
  main.hidden=true;hub.hidden=false;markNav(view)
  hub.dataset.view=view
  const list=course.items,total=list.length,num=list.filter(videoReady).length,i=goal(),l=list[i<0?course.at:i]
  const complete=list.every(done),chapters=chapters29()
  const cta=btn('resume28',(complete?(course.issued?'Ver mi certificado':'Dar mi opinión y obtener certificado'):continueLabel())+' '+icon('arrow'),'primary')
  const summary=`<div class="meter29"><strong>${lessonCount(num,total)+' vistas'}</strong><strong class="pct15">${Math.round(num/total*100)} %</strong>${bar(num,total)}</div>`
  const shortcuts=`<div class="short29">${btn('myLibrary29',icon('bookmark')+' Mis recursos')+btn('myCert29',icon('seal')+' Mis certificados')}</div>`
  const outline=chapters.map(({name,ids})=>`<details class="chapter29" ${ids.includes(i)||view==='classes'?'open':''}><summary>${chapterLabel291(name,ids)}</summary>${rows29(ids)}</details>`).join('')+finalRow291()
  let html='<h1>'+sections[view][1]+'</h1>'
  if(view==='home'){
    const first=esc(course.user.trim().split(/\s+/)[0])
    html=`<h1>${first}, ${complete?'completaste tu curso':num||l.pos?'tu potencial sigue creciendo':'hoy despega tu potencial'}</h1>
    <div class="gran30">${arte30(0)}<div><small>${resumen30()}</small><h2>${titulo30()}</h2>${summary}${cta}</div></div>${shortcuts}
    <h2 class="sec30">Próximos cursos</h2><div class="cursos30">${['Reuniones que sí deciden','Feedback que se entiende','Tu tiempo como jefe'].map((t,n)=>'<div>'+arte30(n+1)+'<div><h3>'+t+'</h3><p>Próximamente</p></div></div>').join('')}</div>`
  }else if(view==='library'){
    const saved=list.map((l,j)=>l.saved?j:-1).filter(j=>j>=0)
    const files=list.map(attachmentLink29).join('')
    html+=(files?'<h2>Materiales del curso</h2>'+files:'')+'<h2>Lecciones guardadas</h2>'+(saved.length?rows29(saved,true):'<p>Aún no guardas lecciones. Toca el marcador de una lección para encontrarla aquí.</p>')+shortcuts
  }else if(view==='classes'){
    const paso=pendingStep(l),titulo=complete?'¡Aprobaste el curso!':paso===4?'Simulador final':paso===2?'Test del capítulo':esc(l.name)
    html=`<button class="volver30" id="volver30">‹ Inicio</button><h1>${titulo30()}</h1><p class="cuenta30">${resumen30(true)}</p>
    <div class="gran30 chica30">${arte30(0)}<div><small>${complete?'Curso completado':paso===4?'Tu primera semana como jefe':paso===2?esc(l.chapter):'Lección '+(i+1)+' · '+time(l.duration)}</small><h2>${titulo}</h2>${summary}${cta}</div></div>
    <h2 class="sec30">Lecciones del curso</h2>${temario30(complete?-1:i,paso)}${about29()}`
  }
  else if(view==='progress'){
    html+=summary+cta+shortcuts+'<h2>Por capítulo</h2>'+outline
  }else if(view==='certs'){
    const req=(a,b,t)=>`<p class="req29">${icon(a===b?'tick':'list')} ${t}<strong>${a} de ${b}</strong></p>`
    const tests=list.filter(l=>l.quiz.length),cases=list.filter(l=>l.story)
    html+=`<h2>${titulo30()}</h2>${req(list.filter(videoReady).length,total,'Videos completados')}
      ${tests.length?req(tests.filter(l=>l.passed).length,tests.length,'Tests aprobados'):''}
      ${cases.length?req(cases.filter(l=>l.casePassed).length,cases.length,cases.length===1?'Simulador aprobado':'Simuladores aprobados'):''}
      ${req(+course.issued,1,course.issued?'Certificado emitido':'Opinión al finalizar')}
      <p>${complete?(course.issued?'Tu certificado está disponible.':'¡Aprobaste! Solo falta tu opinión para ver el certificado.'):'Completa las actividades pendientes y comparte tu opinión.'}</p>${cta}`
  }
  hub.innerHTML=html
  wire29(hub)
  for(const b of hub.querySelectorAll('[data-class]'))b.onclick=()=>visit(+b.dataset.class)
  if($('resume28'))$('resume28').onclick=continueCourse
  for(const [id,dest] of [['myLibrary29','library'],['myCert29','certs']]){
    const b=$(id)
    if(b){b.hidden=dest===view;b.onclick=()=>page(dest)}
  }
  if($('volver30'))$('volver30').onclick=()=>page('home')
  const link=hub.querySelector('.requirements29')
  if(link)link.onclick=()=>page('certs')
  if(!keepScroll){hub.focus({preventScroll:true});window.scrollTo(0,0)}
}


function jumpTo(t){
  $('wrap').classList.remove('sheet28')
  const lesson=currentLesson()
  const seek=()=>{if(currentLesson()===lesson){videoPlayer.currentTime=Math.min(t,videoPlayer.duration);videoPlayer.focus({preventScroll:true});$('stage').scrollIntoView({block:'nearest'})}}
  if(videoPlayer.readyState)seek()
  else videoPlayer.addEventListener('loadedmetadata',seek,{once:true})
}
function keyIdeas(l,a){
  const cues=(l.ideas||'').split('\n').map(line=>line.match(/^(\d+):([0-5]\d)\s+(.+)/)).filter(Boolean).map(m=>({t:+m[1]*60+Number(m[2]),s:m[3]})).sort((x,y)=>x.t-y.t)
  if(cues.length)a.insertAdjacentHTML('beforeend','<h3>Ideas clave</h3><div id="ideas28">'+cues.slice(0,3).map(c=>'<button data-time="'+c.t+'"><b>'+time(c.t)+'</b><span>'+esc(c.s)+'</span></button>').join('')+'</div>')
  for(const b of a.querySelectorAll('[data-time]'))b.onclick=()=>jumpTo(+b.dataset.time)
  currentIdea()
  if(l.attachment)a.insertAdjacentHTML('beforeend',attachmentLink29(l))
  if(l.revisiting)a.insertAdjacentHTML('afterbegin',btn('backQuiz',l.chapterTest?'Volver al test':'Volver al cuestionario','primary'))
  if($('backQuiz'))$('backQuiz').onclick=()=>{l.revisiting=false;moveTo(2)}
}
function currentIdea(){
  const lines=Array.from(document.querySelectorAll('#ideas28 button'))
  const active=lines.findLast(b=>+b.dataset.time<=videoPlayer.currentTime)
  for(const b of lines)b.classList.toggle('playing',b===active)
}
function quizTools(l,a){
  if(course.admin||$('test')||l.practiceScore!=null||!l.tries||l.passed)return
  const more=l.tries<l.maxTries
  // No señala cuáles falló: eso se ve al aprobar o al terminar los intentos.
  a.insertAdjacentHTML('beforeend','<h3>'+(more?'Repasa antes de volver a intentar':'Lecciones para repasar')+'</h3>'+(more?'<p>Verás cuáles fallaste cuando apruebes o uses tus '+l.maxTries+' intentos.</p>':''))
  for(const g of l.guides||[]){
    const m=(g.hint||'').match(/«(.+?)»,?\s*(.*)/),i=m?course.items.findIndex(v=>v.name===m[1]):-1
    if(i<0)continue
    const b=document.createElement('button');b.type='button';b.className='rep30'
    b.innerHTML='<span><strong>'+esc(m[1])+'</strong>'+esc(m[2].charAt(0).toUpperCase()+m[2].slice(1))+'</span>'+icon('right')
    b.onclick=()=>visit(i)
    a.append(b)
  }
}
async function readCover(file){
  if(!file?.size)return ''
  if(file.size>12*1024*1024||!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error('Usa una portada PNG, JPEG o WebP de hasta 12 MB.')
  const bitmap=await createImageBitmap(file)
  try{
    const canvas=document.createElement('canvas'),scale=Math.min(1,480/bitmap.width,720/bitmap.height)
    canvas.width=Math.max(1,Math.round(scale*bitmap.width));canvas.height=Math.max(1,Math.round(scale*bitmap.height))
    canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height)
    for(const q of [.82,.68,.52,.38,.25]){
      const data=canvas.toDataURL('image/jpeg',q)
      if(data.length<=72000)return data
    }
    throw Error('Prueba una portada con menos detalle.')
  }finally{bitmap.close()}
}


// Lección ordenada: una sola fila de controles, dentro del video.
Object.assign(paths,{vol:'M3 9v6h4l6 5V4L7 9ZM17 8.500q3 3.500 0 7',mudo:'M3 9v6h4l6 5V4L7 9ZM17 9l5 6m0-6-5 6'})
const escena=$('stage')
videoPlayer.tabIndex=-1
escena.insertAdjacentHTML('beforeend','<button type="button" id="gran10" aria-label="Reproducir video">'+icon('play')+'</button>'+
  '<div id="ctl10"><p id="sub10" hidden></p><div id="mandos10"><p id="hora10"></p><div id="pista10"><input type="range" id="barra10" min="0" max="1" step="0.1" value="0" aria-label="Posición del video"><span id="marcas10" aria-hidden="true"></span></div>'+
  '<div id="fila10"><button type="button" id="play10"></button><button type="button" id="voz10"></button><button type="button" id="cc10" aria-label="Subtítulos" title="Subtítulos">'+icon('cc')+'</button><button type="button" id="full10"></button></div></div></div>')
$('play10').after($('back'),$('forward'),$('speed'))
$('back').textContent='−10';$('forward').textContent='+10'
let subs10=true,reposo10
const poner10=(id,ic,t)=>{const b=$(id);if(b.title===t)return;b.innerHTML=icon(ic);b.title=t;b.setAttribute('aria-label',t)}
function mandos10(){
  if(!course)return
  const l=currentLesson(),v=videoPlayer,total=v.duration||l.duration||0,t=Math.min(v.currentTime||0,total)
  poner10('play10',v.paused?'play':'pause',v.paused?'Reproducir':'Pausar')
  poner10('voz10',v.muted?'mudo':'vol',v.muted?'Activar sonido':'Silenciar')
  poner10('full10',document.fullscreenElement?'leave':'full',document.fullscreenElement?'Salir de pantalla completa':'Pantalla completa')
  $('cc10').setAttribute('aria-pressed',String(subs10))
  $('hora10').textContent=time(t)+' / '+time(total)
  const barra=$('barra10')
  barra.max=total||1;barra.value=t
  barra.style.setProperty('--va',(total?100*t/total:0)+'%')
  barra.setAttribute('aria-valuetext',time(t)+' de '+time(total))
  for(const m of $('marcas10').children)m.classList.toggle('ya',+m.dataset.t<=t&&t>0)
  const cue=subs10&&(t>0||!v.paused)&&subtitleCues().findLast(c=>c.t<=t)
  $('sub10').hidden=!cue
  if(cue&&$('sub10').textContent!==cue.s)$('sub10').textContent=cue.s
}
function marcas10(){
  const l=currentLesson()
  $('marcas10').innerHTML=(l.ideas||'').split('\n').map(x=>x.match(/^(\d+):([0-5]\d)\s/)).filter(Boolean).slice(0,3).map(m=>60*m[1]+ +m[2])
    .map(t=>'<i data-t="'+t+'" style="left:'+100*t/l.duration+'%"></i>').join('')
}
// Los controles se retiran solos mientras el video avanza.
function despierta10(){
  escena.classList.remove('quieto10')
  clearTimeout(reposo10)
  if(!videoPlayer.paused)reposo10=setTimeout(()=>{if(!videoPlayer.paused&&!$('ctl10').querySelector(':focus-visible'))escena.classList.add('quieto10')},2800)
}
const alterna10=()=>{if(videoPlayer.paused)videoPlayer.play().catch(()=>{});else videoPlayer.pause()}
$('gran10').onclick=()=>{alterna10();$('play10').focus({preventScroll:true})}
$('play10').onclick=alterna10
$('voz10').onclick=()=>{videoPlayer.muted=!videoPlayer.muted}
$('cc10').onclick=()=>{subs10=!subs10;mandos10()}
$('full10').onclick=()=>{
  if(document.fullscreenElement)document.exitFullscreen()
  else if(escena.requestFullscreen)escena.requestFullscreen().catch(()=>{})
  else videoPlayer.webkitEnterFullscreen?.()
}
$('barra10').oninput=e=>{videoPlayer.currentTime=+e.target.value;mandos10()}
$('barra10').onkeydown=e=>{
  const d={ArrowLeft:-5,ArrowDown:-5,ArrowRight:5,ArrowUp:5}[e.key]
  if(d){e.preventDefault();videoPlayer.currentTime=Math.max(0,Math.min(videoPlayer.duration||0,videoPlayer.currentTime+d))}
}
let toque10=false
videoPlayer.addEventListener('pointerdown',e=>{toque10=e.pointerType==='touch'&&escena.classList.contains('quieto10');despierta10()})
videoPlayer.addEventListener('click',()=>{if(!toque10)alterna10()})
videoPlayer.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();alterna10()}})
for(const e of ['pointermove','keydown','focusin'])escena.addEventListener(e,despierta10)
for(const e of ['play','pause','timeupdate','seeked','volumechange','loadedmetadata','emptied','ended'])videoPlayer.addEventListener(e,mandos10)
for(const e of ['play','pause'])videoPlayer.addEventListener(e,despierta10)
videoPlayer.addEventListener('play',()=>escena.classList.add('visto10'))
videoPlayer.addEventListener('webkitbeginfullscreen',()=>{for(const t of videoPlayer.textTracks)t.mode=subs10?'showing':'hidden'})
videoPlayer.addEventListener('webkitendfullscreen',()=>{for(const t of videoPlayer.textTracks)t.mode='hidden'})
document.addEventListener('fullscreenchange',mandos10)

// Lista: el capítulo actual abierto, un círculo por estado y la duración a la derecha.
let capitulo10=-1
const punto10=ok=>'<b class="pt10'+(ok?' ok10':'')+'" aria-hidden="true">'+(ok?icon('tick'):'')+'</b>'
function lista10(){
  const list=$('list'),abiertos=new Set(capitulo10===course.at?[...list.querySelectorAll('details[open]')].map(d=>d.dataset.ch):[])
  capitulo10=course.at
  const fila=(i,k,ok,t,nota,extra='')=>'<div class="unit29"><button class="lesson" data-go="'+i+'" data-k="'+k+'">'+punto10(ok)+'<span>'+(ok?'<span class="sr">Hecho. </span>':'')+esc(t)+extra+'</span><em>'+nota+'</em></button></div>'
  const u=course.items.length-1,f=course.items[u],listo=finalReady(f)
  let num=0
  list.innerHTML=chapters29().map(({name,ids},n)=>{
    const cap=!course.items[ids[0]].intro,vistas=ids.filter(i=>videoReady(course.items[i])).length
    const ok=ids.every(i=>videoReady(course.items[i])&&(!course.items[i].quiz.length||course.items[i].passed))
    return '<details data-ch="'+n+'" '+(ids.includes(course.at)||abiertos.has(String(n))?'open':'')+'><summary>'+(ok?punto10(true)+'<span class="sr">Completo. </span>':'')+'<span>'+(cap?++num+'. ':'')+esc(name)+(cap?'<small>'+vistas+' de '+ids.length+(ids.length===1?' lección':' lecciones')+'</small>':'')+'</span><i>'+icon('down')+'</i></summary>'+
      ids.map(i=>{const l=course.items[i];return fila(i,0,videoReady(l),l.name,time(l.duration),'<small class="sr" data-stamp="'+i+'">'+esc(stamp(l))+'</small>')+
        (l.quiz.length?fila(i,2,l.passed,'Test del capítulo',l.passed?'Aprobado':l.tries?(l.tries<l.maxTries?'Quedan '+(l.maxTries-l.tries):'Sin intentos'):l.quiz.length+' preguntas'):'')}).join('')+'</details>'
  }).join('')+(f.finalCase&&f.story?'<div class="unit29 fin10"><button class="lesson" data-go="'+u+'" data-k="4">'+(f.casePassed?punto10(true):icon(listo?'bag':'lock'))+'<span>Simulador final</span><em>'+(f.casePassed?'Aprobado':listo?'Disponible':'')+'</em></button></div>':'')
  wire29(list)
  highlightStep()
}

// Debajo de las ideas: qué sigue y guardar.
function guardar10(){
  const b=$('guardar10'),s=currentLesson().saved
  if(b)b.setAttribute('aria-pressed',String(!!s))
}
new MutationObserver(()=>{if(course&&!course.admin)guardar10()}).observe($('pin'),{attributes:true,attributeFilter:['aria-pressed']})
function acciones10(){
  if(course.admin||tab!==0)return
  if(!$('guardar10')){
    const h=$('panel').querySelector('h1'),fila=document.createElement('div'),b=document.createElement('button')
    b.type='button';b.id='guardar10';b.title='Guardar lección';b.setAttribute('aria-label','Guardar lección');b.innerHTML=icon('bookmark');b.onclick=()=>$('pin').click()
    fila.className='tit18';h.before(fila);fila.append(h,b)
  }
  guardar10()
  aprende18()
}
// «Qué aprenderás»: a la vista en PC, plegado debajo de las ideas en celular.
const cel18=matchMedia('(max-width:850px)')
function aprende18(){
  const lista=document.querySelector('#activity .obj10'),ideas=$('ideas28')
  if(!lista||!ideas)return
  const antes=$('aprende18'),tag=cel18.matches?'DETAILS':'H3'
  if(antes?.tagName===tag)return
  const t=document.createElement(tag);t.id='aprende18'
  if(cel18.matches){t.innerHTML='<summary>Qué aprenderás'+icon('down')+'</summary>';t.append(lista);ideas.after(t)}
  else{t.textContent='Qué aprenderás';ideas.previousElementSibling.before(t,lista)}
  antes?.remove()
}
cel18.addEventListener('change',aprende18)

aulaFetch('/aula',{method:'POST',headers:{'X-DOV':'1'},body:'{}'}).then(async r=>r.ok?load(null,await r.json()):gate()).catch(()=>gate())

// Los destinos usan identificadores internos mientras se edita. Al guardar,
// se convierten a índices y el servidor revisa que todos sean alcanzables.
function storyEditor(initial){
  const container=$('caseList')
  const scenes=()=>Array.from(container.children)
  const endings=[['pass','Final aprobado'],['neutral','Final parcial'],['fail','Final no aprobado']]
  let serial=0

  function refresh(){
    const all=scenes()
    $('moreC').disabled=all.length>=20
    $('map291').hidden=all.length>0
    all.forEach((scene,index)=>{
      scene.querySelector('summary').textContent='Escena '+(index+1)
      scene.querySelector('.addChoice').disabled=scene.querySelectorAll('.route').length>=(course.structured?4:6)
      scene.querySelectorAll('select').forEach(menu=>{
        const target=menu.value
        menu.replaceChildren(new Option('Elige el destino',''))
        all.slice(index+1).forEach((next,k)=>menu.add(new Option('Ir a escena '+(index+k+2),next.dataset.key)))
        endings.forEach(([key,label])=>menu.add(new Option(label,key)))
        menu.value=target
        if(menu.selectedIndex<0)menu.selectedIndex=0
      })
    })
  }

  function addChoice(scene,data={}){
    const row=document.createElement('div')
    row.className='route'
    row.innerHTML='<label class="field">Decisión<input maxlength="300" required value="'+escapeHtml(data.label)+'"></label>'+
      '<label class="field">Consecuencia<textarea maxlength="2000" required>'+escapeHtml(data.result)+'</textarea></label>'+
      '<label class="field">Después de elegir<select required></select></label>'+
      '<button type="button" class="mini danger">Quitar opción</button>'
    row.querySelector('button').onclick=()=>{row.remove();refresh()}
    scene.querySelector('.choices').append(row)
  }

  function addScene(data={},defer=false){
    const scene=document.createElement('details')
    scene.open=!defer||!scenes().length
    scene.dataset.key='node'+(++serial)
    scene.innerHTML='<summary></summary><label class="field">Situación<textarea class="situation" maxlength="3000" required>'+
      escapeHtml(data.text)+'</textarea></label><div class="choices"></div>'+
      '<div class="actions"><button type="button" class="addChoice outline mini">Añadir opción</button>'+
      '<button type="button" class="removeScene danger mini">Quitar escena</button></div>'
    container.append(scene)
    scene.querySelector('.addChoice').onclick=()=>{addChoice(scene);refresh()}
    scene.querySelector('.removeScene').onclick=()=>{
      if(confirm('¿Quitar la escena y sus opciones? Revisa las conexiones antes de guardar.')){
        scene.remove();refresh()
      }
    }
    for(const choice of data.options||[{},{},{},{}])addChoice(scene,choice)
    if(!defer){refresh();scene.querySelector('textarea').focus()}
  }

  initial.forEach(data=>addScene(data,true))
  refresh()
  scenes().forEach((scene,i)=>scene.querySelectorAll('select').forEach((menu,j)=>{
    const to=initial[i].options[j].to
    menu.value=typeof to==='number'?scenes()[to].dataset.key:to??''
  }))
  $('moreC').onclick=()=>addScene()
  $('map291').onclick=()=>{
    if(scenes().length)return
    const routes=[[1,2,1,2],[3,4,3,4],[4,3,4,3],['pass','neutral','fail','neutral'],['neutral','fail','pass','neutral']]
    for(const route of routes)addScene({},true)
    refresh()
    const nodes=scenes()
    nodes.forEach((scene,i)=>{
      scene.querySelectorAll('select').forEach((menu,j)=>{
        const to=routes[i][j]
        menu.value=typeof to==='number'?nodes[to].dataset.key:to
      })
    })
    $('form').elements.finalCase.checked=true
    nodes[0].querySelector('textarea').focus()
  }
  return ()=>{
    const all=scenes()
    return all.map(scene=>({
      text:scene.querySelector('.situation').value.trim(),
      options:Array.from(scene.querySelectorAll('.route'),row=>{
        const key=row.querySelector('select').value
        const to=key.startsWith('node')?all.findIndex(node=>node.dataset.key===key):key
        return {label:row.querySelector('input').value.trim(),result:row.querySelector('textarea').value.trim(),to}
      })
    }))
  }
}


let activeWeek=null;
async function openWeek21(l){
 if(activeWeek)return;
 if(!course.admin&&!finalReady(l)){notifyUser('Completa los videos y los tests antes del simulador final.');return}
 videoPlayer.pause();
 const box=document.createElement('dialog'),frame=document.createElement('iframe');
 box.id='week21';box.setAttribute('aria-label','Tu primera semana como jefe');
 frame.title='Simulador de liderazgo · Tu primera semana como jefe';
 box.appendChild(frame);document.body.appendChild(box);
 activeWeek={l,box,frame};
 box.addEventListener('cancel',e=>{e.preventDefault();weekClose21(frame.contentWindow,'exit')});
 frame.src='semana21.html?v=77ea0c2cfe';
 box.showModal()
}
async function weekApi21(w,params){
 const active=activeWeek;
 if(!active||w!==active.frame.contentWindow)throw Error('Vuelve a abrir el simulador.');
 const result=await post('/semana21',{...params,...link(active.l)});
 if(activeWeek===active)Object.assign(active.l,result.status);
 return {...result,issued:!!course.issued}
}
async function weekClose21(w,act){
 if(!activeWeek||w!==activeWeek.frame.contentWindow)return;
 const {l,box}=activeWeek;
 activeWeek=null;box.close();box.remove();
 side();panel();
 if(act==='certificate'&&l.casePassed&&!course.admin){await certificate();return}
 if(act==='help'){await showInfo(false,l);return}
 if(!course.admin)page('progress')
}
function weekIntro(l,a){
 const s=l.story;
 const status=course.admin?'Vista del instructor · Sin nota':s.authorized?'Intento adicional autorizado':s.phase==='report'?'Informe disponible':s.phase==='end'?'Revisa el desenlace del sábado':s.turn?`${s.turn} de 6 decisiones confirmadas`:'6 decisiones · 3 alternativas por situación';
 a.innerHTML='<h2>Tu primera semana como jefe</h2><p>Dirige a cinco vendedores en una tienda de electrodomésticos. Tu meta es atender a tiempo a ocho de los primeros diez clientes.</p><p>'+status+'</p>'+btn('weekOpen',course.admin?'Probar simulador':s.phase==='report'?'Ver mi informe':s.phase==='start'?'Empezar simulador':'Continuar simulador','primary');
 $('weekOpen').onclick=()=>openWeek21(l)
}
function configureWeek21(l){
 const select=$('form').elements.week21;
 const classic=$('classicEditor21'),final=$('form').elements.finalCase;
 const max=$('form').elements.caseMax.closest('label'),slot=document.createComment('Intentos');max.before(slot);
 function sync(){
  const value=select.checked;
  classic.hidden=value;
  if(value)$('adaptiveInfo21').prepend(max);else slot.after(max);
  if(value)final.checked=true;
  final.closest('label').hidden=value;
  $('adaptiveInfo21').hidden=!value;
  classic.querySelectorAll('input,textarea,select').forEach(field=>{
    if(value&&field.required){field.required=false;field.dataset.wasRequired='yes'}
    if(!value&&field.dataset.wasRequired)field.required=true
  })
 }
 select.addEventListener('change',sync);sync()
}

// Los recursos se muestran en pantalla porque aquí no hay descargas.
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-hoja]')
  if(!b)return
  const l=course.items.find(x=>x.id===b.dataset.hoja),t=l.resource.replace(/\.pdf$/,'')
  modal(t,'<img class="hoja" src="archivo/'+esc(l.attachment)+'.png" alt="'+esc(t+', hoja de trabajo de una página')+'"><p class="tiny">En el aula real se descarga en PDF.</p>')
})
