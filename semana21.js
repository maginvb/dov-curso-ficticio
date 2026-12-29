'use strict';
const ic=(id,size=20)=>'<svg width="'+size+'" height="'+size+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+({
arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',back:'<path d="M21 12H4m7 7-7-7 7-7"/>',book:'<path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',history:'<path d="M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l4 2"/>',
team:'<circle cx="9" cy="7" r="3.5"/><path d="M2 20v-2a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v2m0-16a3.4 3.4 0 0 1 0 6.5m2 3a5 5 0 0 1 4 5V20"/>',
chat:'<path d="M20 3H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h3v4l6-4h7c1 0 2-1 2-2V5c0-1-1-2-2-2Z"/><path d="M7 9h10m-10 4h5"/>',chart:'<path d="M3 3v18h18M8 16v-5m5 5V5m5 11V8"/>',check:'<path d="m4 12 5 5L20 6"/>',close:'<path d="M5 5l14 14m0-14L5 19"/>',print:'<path d="M6 9V3h12v6M6 17H4c-1 0-2-1-2-2v-4c0-1 1-2 2-2h16c1 0 2 1 2 2v4c0 1-1 2-2 2h-2M6 14h12v7H6zm11-2h1"/>',down:'<path d="m6 9 6 6 6-6"/>',
pin:'<path d="M12 22S4 14.5 4 9a8 8 0 0 1 16 0c0 5.5-8 13-8 13Z"/><circle cx="12" cy="9" r="2.7"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M7 3v4m10-4v4m-9 8 3 3 5-5"/>',
flag:'<path d="M5 21V4c5-5 9 5 15 0v10c-6 5-10-5-15 0"/>',light:'<path d="M9 18c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Zm1 3h4"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',undo:'<path d="M4 9a9 9 0 1 1 1 9M3 3v7h7"/>'
})[id]+'</svg>';
function face(n){
const luc=n==='Lucía',jo=n==='Joel',skin=luc?'#f5cea9':jo?'#dca480':'#e7b698';
return '<svg class="face" aria-hidden="true" viewBox="0 0 64 64"><rect width="64" height="64" fill="'+(luc?'#c5e2f9':jo?'#b3d5f0':'#dae8f7')+'"/><path fill="#152f4f" d="'+(luc?'M10 57q3-7 3-28C13-3 49 1 50 23l5 34Z':'M16 28q-5-21 14-21 21-4 18 21Z')+'"/><path fill="'+(jo?'#10447d':luc?'#06366c':'#063c79')+'" d="M5 66q3-18 24-19h7q20 1 23 19Z"/><path fill="#fff" d="m23 46 9 3 10-3-10 17Z"/><g fill="'+skin+'"><path d="M26 37h12v12l-6 5-6-5Z"/><ellipse cx="32" cy="28" rx="14" ry="17"/><ellipse cx="18" cy="31" rx="2.5" ry="4"/><ellipse cx="46" cy="31" rx="2.5" ry="4"/></g><path fill="#142b44" d="'+(luc?'M17 30Q14 6 33 8q16 0 15 23l-5-10-5-6q-4 7-18 10l-1 6Z':jo?'M16 29q-6-9 0-14 0-9 9-8 6-7 13-1 10-1 10 7 7 8-2 17l-3-12q-10 5-23 1Z':'M17 30Q9 7 25 10q15-8 22 2 5 7-1 17l-3-11q-9 4-22 1Z')+'"/>'+(n==='Marcos'?'<path d="M19 31q3 8 8 4h10q5 4 8-4-1 14-13 15T19 31" fill="#20344b"/>':'')+'<g fill="#142b44"><ellipse cx="26" cy="29" rx="1.3" ry="1.6"/><ellipse cx="38" cy="29" rx="1.3" ry="1.6"/></g><g stroke="#233952" stroke-width="1.3" stroke-linecap="round" fill="none"><path d="M23 25q3-1 6 0m6 0q3-1 6 0"/>'+(jo?'<path d="M20 27h10v4q-6 6-10 0Zm14 0h10v4q-5 6-10 0Zm-4 1h4"/>':'')+'</g><path d="M28 37q4 3 8 0" stroke="'+(n==='Marcos'?'#fff':'#993f39')+'" fill="none" stroke-linecap="round" stroke-width="1.5"/></svg>'
}
const city=()=>{const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
return `<svg class="city" viewBox="0 0 560 258" fill="none" aria-hidden="true">
<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#a6b7c9" stop-opacity="0"/><stop offset="1" stop-color="#a6b6c8"/></linearGradient>
<linearGradient id="window" x2=".2" y2="1"><stop stop-color="#16417a"/><stop offset="1" stop-color="#7790ab"/></linearGradient>
<pattern id="block" width="9" height="12" patternUnits="userSpaceOnUse"><path d="M1 3h4v5H1Z" fill="#bdc9d6" opacity=".35"/></pattern>
<linearGradient id="tv" x2="1" y2="1"><stop stop-color="#f2faff"/><stop offset="1" stop-color="#9fb0c4"/></linearGradient>
</defs>
<path fill="url(#sky)" d="M0 0h560v205H0Z"/><circle cx="438" cy="93" r="65" fill="#b4e4ff" opacity=".58"/>
<path d="M0 90 55 71l27 8 49-17 140 67L451 94l46-20 63-26v139H0Z" fill="#98abc0" opacity=".48"/>
<path d="M25 45h51m-22-7h42m299-18h29m34 31h46m-14 8h32" stroke="#c6eaff" stroke-width="2" opacity=".6" stroke-linecap="round"/>
${[[0,84,32],[32,109,41],[75,65,34],[108,95,43],[390,112,67],[455,87,43],[502,121,31],[529,70,39]].map(([x,y,w])=>`<path d="M${x} 198V${y}h${w}v${198-y}Z" fill="#063973"/><rect x="${x+3}" y="${y+7}" width="${w-7}" height="${190-y}" fill="url(#block)"/>`).join('')}
<path d="M0 197h560v61H0Z" fill="#06366d"/><path d="M0 198h560v28H0Z" fill="#b7c4d3"/><path d="M0 226h560v5H0Z" fill="#dbf0fe"/><path d="M65 211h405l25 9H35Z" fill="#7891ac"/>
<path d="M0 245h48m29 0h52m29 0h53m29 0h53m29 0h53m29 0h53m29 0h53" stroke="#94a7bd" stroke-width="3"/>
<path fill="#0f447f" d="M108 55h295l59 26v124l-59 9H108Z"/><path fill="#bedffa" d="M108 55h295v159H108Z"/>
<path d="M98 41h314v41H98Z" fill="#f3f9ff"/><path d="M412 41l59 28v33l-59-20Z" fill="#92a6bc"/>
<path d="M102 45h306v33H102Z" fill="#06386f"/><path d="M417 49l50 23v24l-50-17Z" fill="#053265"/>
<g fill="#fff"><path d="M227 53h17v14h-17zm19 0h9v14h-9zm11 0h25v14h-25Z" opacity=".24"/><path d="M250 49h10l-7 9h9l-18 16 5-12h-7Z"/></g>
<path stroke="#c3e4ff" stroke-width="2" d="M132 61h76m79 0h85"/>
<path d="M118 96h274v110H118Z" fill="url(#window)"/><path d="M118 106h274v18H118Z" fill="#072e65"/><path d="M118 189h274v15H118Z" fill="#708aa8"/>
<path fill="#103867" d="M130 144h79v48h-79z"/><path fill="url(#tv)" d="M133 147h73v42h-73z"/><path fill="#7d95af" d="m133 178 25-20 24 19 24-12v24h-73z"/><path fill="#06386f" d="m133 189 30-14 13 6 15-8 15 9v7Z"/><circle cx="189" cy="158" r="6" fill="#fff"/>
<path d="M151 197h36m-18-6v6" stroke="#173554" stroke-width="4"/>
<rect x="303" y="132" width="37" height="67" rx="3" fill="#eaf6ff"/><path d="M303 155h37m-31-4v-10m0 19v10" stroke="#7a93ae" stroke-width="2"/>
<rect x="343" y="155" width="41" height="44" rx="3" fill="#d6eeff"/><circle cx="363" cy="180" r="12" stroke="#9eb0c4" stroke-width="3" fill="#053366"/><path d="M349 161h12m11 0h6" stroke="#6682a2" stroke-width="3"/>
<path d="M116 199h278v6H116Z" fill="#dcf0ff"/><path d="M218 107h77v107h-77Z" fill="#aed8f8"/><path d="M222 112h69v102h-69Z" fill="url(#window)"/><path d="M224 130h65v77h-65Z" fill="#153f73"/><path d="M256 129v85m-34-86h69" stroke="#a5b6c8" stroke-width="3"/><path d="M250 166v12m12-12v12" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
<path d="M129 127h13m39 0h13m158 0h13m-56 0h13" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
<path d="m120 168 33-47h14l-47 65zm66 30 30-44v-17l-41 61zm124 0 53-78h13l-52 78zm-87-17 36-52h7l-43 65Z" fill="#e9f8ff" opacity=".17"/>
<path fill="#063972" d="m412 108 39 14v64l-39 3Z"/><path d="m420 122 23 8v42l-23 1Z" fill="#074283"/>
${repeat(12,i=>`<path d="M${103+25.4*i} 82h25.5L${92+27.25*(i+1)} 108h-27.4Z" fill="${i%2?'#96a9be':'#e3f5ff'}"/><path d="M${92+27.25*i} 108h27.3v5a13.65 9.5 0 0 1-27.3 0Z" fill="${i%2?'#074386':'#b2d9fb'}"/>`)}
<path d="M210 214h92l9 5H201Z" fill="#f1f9ff"/>
${[59,494].map((x,i)=>`<g transform="translate(${x} ${i?0:4})"><ellipse cy="210" rx="27" ry="4" fill="#063a74"/><path d="M-4 209v-66h8v66Z" fill="#0d325e"/><g fill="#0c4785"><circle cy="126" r="27"/><circle cx="-14" cy="150" r="23"/><circle cx="12" cy="147" r="28"/></g><circle cx="5" cy="128" r="24" fill="#063b77"/><circle cx="14" cy="120" r="14" fill="#6a85a3"/><path d="M0 177v-44m0 27 19-17m-19 7-9-9" stroke="#113966" stroke-width="3"/></g>`).join('')}
<path d="M0 192h38v21H0zm525 1h35v21h-35Z" fill="#0b396e"/><g stroke="#0b396e" stroke-width="3"><path d="M527 209V94q0-9 9-9h13m-462 124V91q0-7-7-7H63"/><path d="M539 85h14M61 84h13" stroke-width="6"/></g>
<g fill="#143866"><ellipse cx="305" cy="219" rx="17" ry="2"/><ellipse cx="331" cy="219" rx="16" ry="2"/><path d="M297 216l2-24h11l2 24h-4l-4-18-3 18Z M325 216l1-23h11l1 23h-4l-3-18-2 18Z"/><circle cx="304" cy="169" r="6"/><circle cx="331" cy="169" r="6"/></g><path d="M298 194v-17q6-5 12 0l2 17Z" fill="#073e7c"/><path d="M324 194l2-17q6-5 11 0l2 17Z" fill="white"/><path d="M299 178l-4 15m14-14 10 6" stroke="#073e7c" stroke-width="4" stroke-linecap="round"/><path d="M326 178l-6 9m17-9 4 13" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
</svg>`};


const $=q=>document.querySelector(q), main=$('#main'),modal=$('#modal');
const pairs=[[2,5],[1,3],[0,4]],brief='La meta es atender a ocho de los primeros diez clientes antes de dos minutos.';
let data,s,state={},busy=false,historical=false,issued=false,scenes,full,metrics,questions,principles,title,team,days;
const opt=(p,i)=>p.selected[i],coach=(p,i)=>opt(p,i).tip,saturday=p=>p.saturday;
const assess=p=>({...p.assessment,verdict:{pass:'Aprobado',neutral:'Parcial',fail:'Sin aprobar'}[p.assessment.verdict]});
const btn=(act,label,cls='plain',extra='')=>`<button type="button" data-act="${act}" class="${cls}" ${extra}>${label}</button>`;
const cta=(act,label,extra='')=>btn(act,label+ic('arrow'),'primary',extra);
const quote=(name,msg)=>`<div class="quote">${face(name)}<div><strong>${name}</strong><p>«${msg.replace(/\.$/,"")}»${msg.endsWith("?")?"":"."}</p></div></div>`;
const tag=(i,t)=>`<div class="tag">${ic(i,18)}${t}</div>`;
const roster=()=>`<div class="roster">${team.map(([n,t])=>`<div>${face(n)}<div><strong>${n}</strong><p>${t}</p></div></div>`).join('')}</div>`;
function trial(i){
 const r=data.records[i];
 if(r)return r.practice?'Práctica sin nota · '+r.number:'Intento '+r.number+' de '+s.limit;
 return data.admin?'Vista del instructor':s.mode==='practice'?'Práctica sin nota':(s.authorized?'Intento autorizado · ':'Intento ')+s.attempt+' de '+s.limit
}
const panel=(a,b,cls='')=>`<div class="split ${cls}"><section class="blue">${a}</section><section class="paper">${b}</section></div>`;
const detail=(label,content,cls='')=>`<details class="${cls}"><summary>${label}${ic('down')}</summary><div class="detail">${content}</div></details>`;
function step(i,feedback){
 return `<div class="steps"><div><strong>Decisión ${i+1} de 6</strong><small>${trial(-1)}</small></div><ol aria-label="Tu semana">${days.map((d,k)=>`<li class="${k<i||k===i&&feedback?'done':k===i?'now':''}" ${k===i?'aria-current="step"':''}><span>${k<i||k===i&&feedback?ic('check',16):k+1}</span>${d}</li>`).join('')}</ol></div>`;
}
function dashboard(path,highlight){
 
 return `<div class="dashboard" aria-label="Indicadores de la semana">${metrics.map((m,i)=>`<div class="${m===highlight?'highlight':''}">${ic(['team','chat','chart'][i],23)}<div><b>${m}</b><small>${path.length>pairs[i][1]?"Para revisar al cierre":path.length>pairs[i][0]?'En observación':'Sin observar'}</small></div></div>`).join('')}</div>`;
}

function rules(){
 return `<h3>Lo que puedes decidir</h3><p>Puedes cambiar puestos y mover descansos sin quitarlos. Tienes cinco vendedores, sin refuerzos. Solo tú autorizas horas extra.</p>
 <h3>Cómo se evalúa</h3><p>Para aprobar necesitas al menos 8 de 12 puntos en la semana y lograr las tres competencias. Cada decisión suma 0 si el problema sigue pendiente, 1 si avanzas o 2 si lo resuelves.</p><p>En el acumulado semanal, las seis decisiones valen lo mismo. En cada competencia hay dos oportunidades. La segunda pesa el doble para reconocer que puedes corregir el rumbo. La meta por competencia es 4 de 6.</p><p>La cifra de clientes describe el turno. El informe evalúa tus decisiones. ${data.admin?"Esta vista permite practicar sin calificar.":"Dispones de "+s.limit+" intento(s). Después de aprobar o agotarlos puedes practicar sin cambiar tu resultado."}</p>`;
}
function start(){
 return panel(`${tag('pin','Lima · Tienda de electrodomésticos')}<h1>${title}</h1><p class="lead">El viernes eras uno de los seis vendedores. Hoy eres el jefe de los otros cinco.</p>${city()}`,
 `<h2>Tu desafío</h2><p>Tienes una semana para reducir la espera en la entrada.</p>
 <div class="goal"><div><small>Viernes pasado</small><b>6 de 10</b></div>${ic('arrow',26)}<div><small>Meta del sábado</small><b>8 de 10</b></div></div>
 <p>El sábado, al menos ocho de los primeros diez clientes deben recibir atención antes de dos minutos. El vendedor debe acercarse y preguntar qué necesitan.</p>
 <div class="begin">${cta('begin','Empezar mi primera semana')}<small>6 decisiones · Sin límite de tiempo</small></div>
 ${detail('Conoce a tu equipo',roster())}${detail('Reglas y evaluación',rules())}`,'welcome');
}
function scene(feedback){
 const path={length:state.turn},pick=state.pick,i=path.length-Number(feedback),s=feedback?scenes[i]:data.scene,x=data.effect;
 const left=tag('clock',s.time)+`<h1>${s.title}</h1>`+(feedback?`<div class="choice"><b>Tu decisión</b><p>${x.act}</p></div><p class="muted">${s.skill}</p>`:`<p>${s.body}</p>${quote(s.who,s.chat)}`);
 const right=feedback?`<h2>Qué pasó</h2><p class="effect">${x.effect}</p>${quote(x.speaker,x.reply)}
 <div class="row next">${cta('next',['Continuar al martes','Continuar al miércoles','Continuar al jueves','Continuar al viernes','Ir al cierre del viernes','Ver el cierre del sábado'][i])}</div>`:
 `<fieldset><legend>${s.question}</legend>${[...'012'].map((id,j)=>`<label class="option"><input type="radio" name="response" value="${id}" ${pick===id?'checked':''}><span class="letter">${'ABC'[j]}</span><span>${s.opts[id].act}</span></label>`).join('')}</fieldset>
 <div class="row bottom" id="confirmbar"><small id="hint" aria-live="polite">${pick===''?'Elige una opción.':'Puedes cambiar tu elección.'}</small>${cta('confirm','Confirmar decisión',pick===''?'disabled':'')}</div>`;
 return step(i,feedback)+panel(left,right,feedback?'feedback':'play')+dashboard(path,feedback?s.metric:'');
}
function end(){
 const f=data.ending;
 return panel(`${tag('calendar','Sábado · Mediodía')}<h1>${f.title}</h1><p>${f.operational}</p><p>${f.voice}</p>${city()}`,`<h2>El turno en cifras</h2><div class="goal"><div><small>A tiempo</small><b>${f.served} de 10</b></div><div><small>Fila de recojo</small><b>${f.queue} máx.</b></div></div>${quote(f.speaker,f.quote)}<h3>¿Qué decisión tuya influyó en lo que pasó?</h3><p>Piénsalo un momento antes de abrir el informe.</p>${cta('report','Ver mi informe')}`,'ending');
}

function comparison(path,prev){
 const index=path.selected.findIndex((x,i)=>x.act!==prev.selected[i].act);
 const diff=index<0?'<p>Tomaste las mismas decisiones. ¿Cuál cambiarías para explorar otra manera de dirigir?</p>':`<p>Tu primer cambio fue en «${scenes[index].title}».</p><div class="duo">${[prev,path].map((p,i)=>`<div><h3>${i?'Esta vez':'Antes'}</h3><p>${opt(p,index).act}</p><p>${opt(p,index).effect}</p></div>`).join('')}</div>`;
 return `${diff}<table><thead><tr><th>Indicador</th><th>Antes</th><th>Ahora</th></tr></thead><tbody>${[...metrics,'A tiempo','Acumulado'].map((m,i)=>`<tr><th>${m}</th>${[prev,path].map(p=>`<td>${i<3?assess(p).labels[i]:i===3?saturday(p).served+' de 10':assess(p).total+' de 12'}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
const competency=['delegar con límites claros','escuchar al equipo y acordar cómo avisar','comprobar la atención en ambos puestos'];
function coaching(path){
 const a=assess(path),gaps=a.totals.map((v,i)=>v<4?i:-1).filter(i=>i>=0);
 const complete=a.verdict==='Aprobado',all=a.total===12;
 const weak=a.totals.indexOf(Math.min(...a.totals));
 const [early,late]=pairs[weak];
 let focus=!gaps.length&&!a.steady?a.pts.indexOf(0):all?5:a.pts[late]===2?early:late;
 const corrected=pairs.filter(([i,j])=>a.pts[i]<2&&a.pts[j]===2&&j!==focus);
 const other=a.pts.map((v,i)=>i===focus?-1:v);
 const best=corrected.length?corrected[0][1]:other.lastIndexOf(Math.max(...other));
 const strong=corrected.length?'Cómo corregiste el rumbo':a.pts[best]===2?'Tu mejor decisión':a.pts[best]===1?'Lo que puedes aprovechar':'Otra decisión para revisar';
 const label=all?'Una conducta para mantener':complete?'Un detalle para afinar':!gaps.length?'Dónde ganar constancia':'Tu oportunidad de mejora';
 const reason=complete?'Lograste las tres competencias y alcanzaste el mínimo semanal.':!gaps.length?`Recuperaste las tres competencias al cierre. En la semana reuniste ${a.total} de los 8 puntos necesarios para aprobar.`:`Para avanzar, vuelve a practicar cómo ${new Intl.ListFormat('es').format(gaps.map(i=>competency[i]))}.`;
 const totalLine=a.steady?'Mínimo alcanzado':`Falta${a.total===7?'':'n'} ${8-a.total} punto${a.total===7?'':'s'} para el mínimo`;
 let action=coach(path,focus);
 
 const link=focus<3&&a.pts[pairs[scenes[focus].axis][1]]===2?'Ya lo corregiste al cierre. La próxima vez, anticípate. ':'';
 return {focus,best,strong,label,reason,totalLine,action:link+action};
}
function report(){
 const path=data.report,practice=data.records[data.current].practice,n=data.current,prior=historical,f=saturday(path),a=assess(path),c=coaching(path);
 const resume=btn('resume',ic('back')+'Volver al recorrido','secondary');
 const again=data.admin||s.remaining===0?'Practicar sin nota':'Volver a intentarlo · '+s.remaining+' disponible'+(s.remaining===1?'':'s');
 const retry=data.admin?cta('again','Volver a probar'):s.official==='Aprobado'?btn('again','Practicar sin nota','secondary')+cta('certificate',issued?'Ver mi certificado':'Dar mi opinión y obtener certificado'):s.remaining?cta('again',again):btn('help','Pedir otro intento','secondary')+cta('again',again);
 const message=data.admin?'<p class="notice">Vista del instructor. Este ensayo no modifica el avance de los alumnos.</p>':practice?'<p class="notice">Práctica sin nota. Resultado evaluado · '+(s.official||'Pendiente')+'</p>':!s.remaining&&s.official!=='Aprobado'?'<p class="notice">Agotaste tus intentos. Puedes practicar o solicitar otro al instructor.</p>':'';
 const moment=(i,label)=>`<article><h3>${label}</h3><b>${scenes[i].time} · ${scenes[i].skill}</b><p>${opt(path,i).balance}</p></article>`;
 const indicators=full.map((m,j)=>detail(`<span>${m}</span><span class="level">${a.labels[j]}</span>`,`<p><b>${questions[j]}</b></p>${pairs[j].map(i=>`<p><b>${scenes[i].time}</b> · ${opt(path,i).balance}</p>`).join('')}<p class="method">Para esta competencia, la segunda decisión pesa el doble. Tu resultado es ${a.totals[j]} de 6. Se logra con 4.</p>`,'metric')).join('');
 const log=scenes.map((s,i)=>{const x=opt(path,i);return `<article class="entry">${tag('calendar',s.time)}<h3>${s.title}</h3><p>${path.selected[i].body}</p><p><b>${x.act}</b></p><p>${x.effect}</p>${quote(x.speaker,x.reply)}<p>${x.balance}</p><div class="lesson"><b>Principio · ${principles[i][0]}</b><p>${principles[i][1]}</p><p><b>Para aplicarlo</b> · ${coach(path,i)}</p></div><small>${['Quedó pendiente · 0 de 2','Avanzaste · 1 de 2','Resolviste · 2 de 2'][a.pts[i]]}</small></article>`}).join('');
 return `<div class="report"><div class="row actions">${prior?resume:'<strong>Informe de liderazgo</strong>'}</div>
 <section class="headline"><div class="tag">${title} · ${trial(n)}</div><h1>${practice?'Práctica completada':'Liderazgo · '+a.verdict}</h1><p>${c.reason}</p>${message}</section>
 <section class="overview"><div class="result"><div><b>${f.served} de 10</b><small>${f.served>=8?'Meta de atención lograda':'Meta de atención pendiente'}</small></div><div><h2>${f.title}</h2><p>${f.outcome}</p></div></div>
 ${detail(`<span>Acumulado semanal</span><span class="level">${a.total} de 12 · ${a.steady?'Logrado':'Mínimo 8'}</span>`,`<p>${c.totalLine}. Aquí las seis decisiones valen lo mismo. Una solución completa suma dos puntos, un avance suma uno y un problema pendiente suma cero. Para aprobar necesitas al menos ocho y las tres competencias logradas.</p>`,'metric total')}
 ${indicators}</section>
 <section class="review"><div class="duo">${moment(c.best,c.strong)}${moment(c.focus,c.label)}</div><div class="phrase"><b>Para aplicar en tu trabajo</b><p>${c.action}</p></div></section>
 <section class="links">${n?detail('Comparar con el recorrido anterior',comparison(path,data.previous),'compare'):''}
 ${detail('Ver mis seis decisiones',log+`<article class="entry"><h3>Sábado · ${f.title}</h3><p>${f.operational} ${f.voice}</p><p>${f.served} de 10 recibieron atención a tiempo. En recojo esperaron hasta ${f.queue} personas.</p>${quote(f.speaker,f.quote)}</article>`,'log')}
 <div class="row final"><p>${f.think}</p>${prior?resume:retry}</div></section></div>`;
}
function render(){
 const count=data.records.length;
 $('#tools').innerHTML=btn('exit',ic('back')+'Aula')+(count?btn('history',ic('history')+'Intentos'):'')+btn('guide',ic('book')+'Guía');
 $('#local').textContent=data.admin?'Vista del instructor · Sin nota':'Avance guardado en este navegador';
 main.innerHTML=historical||data.phase==='report'?report():data.phase==='start'?start():data.phase==='end'?end():scene(data.phase==='effect');
 main.focus({preventScroll:true});window.scrollTo(0,0);
}
function show(name,content){
 modal.innerHTML=`<div class="row"><h2 id="dlgTitle">${name}</h2>${btn('close',ic('close'),'plain','aria-label="Cerrar" autofocus')}</div>`+content;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
function guide(){
 show('Guía del simulador · 2.1',`<h3>Tu encargo</h3><p>${brief}</p>${rules()}<h3>Tu equipo</h3>${roster()}<p>Retoma la simulación desde Mi avance. Las decisiones confirmadas quedan guardadas.</p>`);
}
document.addEventListener('change',e=>{
 if(e.target.name!=='response'||state.phase!=='decision')return;
 state.pick=e.target.value;
 $('[data-act="confirm"]').disabled=false;
 $('#hint').textContent='Puedes cambiar tu elección.';
 if(matchMedia('(max-width:820px) and (min-height:426px)').matches){
  const card=e.target.closest('label'),bar=$('#confirmbar');
  const r=card.getBoundingClientRect(),top=bar.getBoundingClientRect().top;
  if(r.bottom>top-8) window.scrollBy(0,r.bottom-top+12);
  else if(r.top<0)card.scrollIntoView({block:'center'});
 }
});

// El aula responde por mensajes desde la ventana que contiene este marco.
const esperas={};let pedido=0;
const pedir=m=>new Promise((ok,no)=>{esperas[++pedido]=[ok,no];parent.postMessage({dov:1,n:pedido,...m},'*')});
addEventListener('message',e=>{
 const r=e.data;if(e.source!==parent||r?.dov!==1||!esperas[r.n])return;
 const [ok,no]=esperas[r.n];delete esperas[r.n];r.error?no(Error(r.error)):ok(r.ok)
});
async function sync(op,index){
 if(busy)return;
 busy=true;
 const error=$('#error');
 error.hidden=true;
 main.setAttribute('aria-busy','true');
 try{
  const params={op,count:s?.count,step:s?.turn};
  if(op==='confirm'){
   if(state.pick==='')return;
   params.choice=Number(state.pick)
  }
  if(op==='history')params.index=index;
  const res=await pedir({params});
  s=res.status.story;data=res.data;issued=res.issued;historical=op==='history';
  ({scenes,full,metrics,questions,title,team,days}=data.meta);
  principles=data.report?.principles;
  state={turn:s.turn,phase:data.phase,pick:''};
  render()
 }catch(e){
  error.textContent=window.parent===window?'Abre el simulador desde el aula.':e.message+' ';
  if(parent!==window)error.insertAdjacentHTML('beforeend',btn('resume','Retomar')+btn('exit','Volver al aula'));
  error.hidden=false;window.scrollTo(0,0)
 }finally{busy=false;main.removeAttribute('aria-busy')}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]');if(!b||b.disabled||busy)return;
 const act=b.dataset.act;
 switch(act){
 case 'guide':return guide();
 case 'close':return modal.close();
 case 'history':return show('Mis intentos',data.records.map((r,i)=>btn('past','<span>'+trial(i)+'<small>'+r.title+'</small></span><b>'+r.result+'</b>'+ic('arrow'),'record','data-n="'+i+'"')).reverse().join(''));
 case 'past':modal.close();return sync('history',Number(b.dataset.n));
 case 'print':return window.print();
 case 'help':case 'certificate':case 'exit':return parent.postMessage({dov:1,act},'*');
 default:return sync(act)
 }
});
let folding=[];
window.addEventListener('beforeprint',()=>{folding=[...document.querySelectorAll('main details:not([open])')];folding.forEach(d=>d.open=true)});
window.addEventListener('afterprint',()=>{folding.forEach(d=>d.open=false);folding=[]});
sync('resume');
