// Reglas del aula para la demostración. Calculan avance, tests, simulador y certificado
// en este navegador, con los mismos criterios que el servidor de DOV Learning.
function crearAula(curso, D, opciones = {}) {
  const reloj = opciones.reloj || (() => performance.now() / 1000)
  const hoy = opciones.hoy || (() => Date.now() / 1000)
  const azar = opciones.azar || (lista => lista[Math.floor(Math.random() * lista.length)])
  const FINALES = {pass: 'Aprobado', neutral: 'Resultado parcial', fail: 'No aprobado'}
  const copia = x => JSON.parse(JSON.stringify(x))
  // Nombre propio con mayúscula; si la persona ya combinó mayúsculas y minúsculas, se respeta.
  const propio = n => n !== n.toLowerCase() && n !== n.toUpperCase() ? n : n.toLowerCase().split(' ')
    .map((w, i) => i && ['de', 'del', 'la', 'las', 'los', 'y'].includes(w) ? w : w.replace(/(^|[-'’])(\p{L})/gu, (_, a, b) => a + b.toUpperCase())).join(' ')
  const exige = (ok, mensaje = 'Datos incorrectos.', codigo = 400) => {
    if (!ok) throw Object.assign(Error(mensaje), {codigo})
  }
  const entero = n => Number.isInteger(n)
  let datos = opciones.datos || {alumno: '', avance: {}, certificado: null}
  const relojes = {}

  const estado = l => datos.avance[l.id] ? copia(datos.avance[l.id]) : {pos: 0, ranges: [], passed: false, tries: 0, score: null, choice: null}
  const guardar = (l, s) => {
    datos.avance[l.id] = copia(s)
    opciones.guardar?.(datos)
  }

  // Simulador
  const PARES = [[2, 5], [1, 3], [0, 4]]
  function evaluar(ruta) {
    const pts = [...ruta].map(Number), total = pts.reduce((a, b) => a + b, 0)
    const totals = PARES.map(([i, j]) => pts[i] + 2 * pts[j]), menor = Math.min(...totals)
    return {total, pts, totals, labels: totals.map(v => v >= 4 ? 'Logrado' : v >= 2 ? 'Por fortalecer' : 'Necesita práctica'),
      steady: total >= 8, verdict: menor < 2 ? 'fail' : menor >= 4 && total >= 8 ? 'pass' : 'neutral'}
  }
  function barajar(previo) {
    const todas = ['012', '021', '102', '120', '201', '210']
    for (;;) {
      const orden = Array.from({length: 6}, (_, d) => azar(todas.filter(x => !previo || x !== previo[d])))
      if ([0, 1, 2].every(i => evaluar(orden.map(f => f[i]).join('')).verdict !== 'pass')) return orden
    }
  }
  const escena = ruta => D.nodes[D.situations[ruta]]
  const opcion = (ruta, i) => escena(ruta.slice(0, i)).opts[+ruta[i]]
  const oficial = s => s.verdict || null
  function intentos(l, s) {
    const actual = s.round ?? 1, usado = oficial(s) ? actual : actual - 1
    const total = Math.max(l.caseMax ?? 1, s.retake ? actual : usado)
    return {used: usado, limit: total, remaining: oficial(s) === 'pass' ? 0 : Math.max(0, total - usado), attempt: actual}
  }
  function resumenSimulador(l, s) {
    const run = s.week21 || {}, phase = run.phase ?? 'start', turn = (run.path || '').length
    const hist = s.history21 || [], fin = hist.length && ['end', 'report'].includes(phase) ? hist.at(-1) : null
    const name = FINALES[oficial(s)] ?? null, nota = [...hist].reverse().find(h => !h.practice)
    const a = nota && evaluar(nota.path)
    const primero = 'firstCase' in s ? s.firstCase : oficial(s)
    return {...intentos(l, s), engine: 'semana21', mode: run.mode ?? 'graded', turn, phase, step: turn,
      count: s.decisions ?? 0, waiting: false, options: [], route: [], pending: !!s.retake,
      authorized: !!(s.retake && s.authorized), official: name, first: FINALES[primero] ?? null, historySize: hist.length,
      end: fin ? (fin.practice ? 'Práctica completada' : name) : null,
      leadership: nota ? {total: a.total, labels: a.labels, ending: D.outcomes[D.paths[nota.path][0]].title} : null}
  }
  function informe(h) {
    const [idx, tips] = D.paths[h.path]
    return {assessment: evaluar(h.path), saturday: D.outcomes[idx], principles: D.principles,
      selected: tips.slice(0, 6).map((t, i) => ({...opcion(h.path, i), body: escena(h.path.slice(0, i)).body, tip: D.tips[t]}))}
  }
  const META = Object.fromEntries(['title', 'team', 'scenes', 'days', 'metrics', 'full', 'questions'].map(k => [k, D[k]]))
  function vista(s, index = null) {
    const run = s.week21 || {}, path = run.path || '', hist = s.history21 || [], phase = run.phase ?? 'start'
    const d = {meta: META, admin: false, phase, records: [], current: hist.length - 1}
    if (phase === 'decision') {
      const {opts, ...resto} = escena(path)
      d.scene = {...resto, opts: [...run.order[path.length]].map(i => ({act: opts[+i].act}))}
    }
    if (phase === 'effect') {
      const x = opcion(path, path.length - 1)
      d.effect = {act: x.act, effect: x.effect, speaker: x.speaker, reply: x.reply}
    }
    for (const [i, h] of hist.entries()) {
      if (i === hist.length - 1 && ['end', 'effect'].includes(phase) && path.length === 6) break
      d.records.push({practice: h.practice, number: h.number, title: D.outcomes[D.paths[h.path][0]].title,
        result: h.practice ? 'Completada' : FINALES[evaluar(h.path).verdict]})
    }
    if (phase === 'end') d.ending = D.outcomes[D.paths[path][0]]
    if (index === null && phase === 'report') index = hist.length - 1
    if (index !== null) {
      exige(entero(index) && index >= 0 && index < d.records.length, 'Informe no disponible.', 409)
      Object.assign(d, {current: index, report: informe(hist[index]), previous: index ? informe(hist[index - 1]) : null})
    }
    return d
  }
  function otroIntento(l, s) {
    const v = oficial(s)
    if (!v || v === 'pass' || !intentos(l, s).remaining) return false
    s.firstCase ??= v
    Object.assign(s, {choice: null, verdict: null, retake: true, authorized: false, round: (s.round ?? 1) + 1, decisions: (s.decisions ?? 0) + 1})
    delete s.run
    delete s.week21
    return true
  }
  function simulador(l, s, p) {
    const op = p.op ?? 'resume'
    exige(['resume', 'history', 'begin', 'confirm', 'next', 'report', 'again'].includes(op), 'Acción de simulador incorrecta.')
    if (op === 'resume' || op === 'history') return vista(s, op === 'history' ? p.index ?? null : null)
    const count = s.decisions ?? 0
    exige(p.count === count, 'La sesión cambió. Retoma el simulador.', 409)
    const run = s.week21 || {}, phase = run.phase ?? 'start'
    let path = run.path || ''
    if (op === 'begin' || op === 'again') {
      exige(phase === (op === 'begin' ? 'start' : 'report'), 'Ya hay un recorrido activo.', 409)
      if (op === 'again' && intentos(l, s).remaining) exige(otroIntento(l, s), 'No tienes otro intento disponible.', 409)
      const practica = !!oficial(s)
      if (practica) s.replays = (s.replays ?? 0) + 1
      s.week21 = {phase: 'decision', path: '', order: barajar(run.order), mode: practica ? 'practice' : 'graded'}
    } else if (op === 'confirm') {
      exige(phase === 'decision' && p.step === path.length, 'La decisión ya cambió.', 409)
      exige(entero(p.choice) && p.choice >= 0 && p.choice < 3, 'Elige una de las tres alternativas.')
      path += run.order[path.length][p.choice]
      Object.assign(run, {phase: 'effect', path})
      if (path.length === 6) {
        const practice = run.mode === 'practice', {verdict} = evaluar(path)
        s.history21 = [...s.history21 || [], {path, number: practice ? s.replays ?? 1 : s.round ?? 1, practice}]
        if (!practice) {
          Object.assign(s, {verdict, choice: p.choice, retake: false, authorized: false})
          s.firstCase ??= verdict
        }
      }
    } else if (op === 'next') {
      exige(phase === 'effect', 'Ya avanzaste a la siguiente situación.', 409)
      run.phase = path.length === 6 ? 'end' : 'decision'
    } else {
      exige(phase === 'end', 'Completa la semana antes del informe.', 409)
      run.phase = 'report'
    }
    s.decisions = count + 1
    return vista(s)
  }

  // Videos y tests
  function mirar(l, s, p) {
    const now = reloj(), dur = l.duration, event = p.event ?? 'tick', items = p.ranges ?? [], rate = p.rate ?? 2
    exige(Number.isFinite(p.pos) && p.pos >= 0 && p.pos <= dur + .5 && ['play', 'tick', 'pause', 'seek'].includes(event) && rate >= .25 && rate <= 2)
    const pos = Math.min(dur, p.pos), ses = relojes.sesion
    const activo = ses && ses[0] === l.rev && now - ses[1] >= 0 && now - ses[1] <= 35
    if (activo && event !== 'play') {
      let libre = Math.min(70, (now - ses[1]) * Math.max(ses[2], rate) + ses[3])
      const tramos = s.ranges.map(r => [...r]), unidos = []
      for (const [a, z] of items) {
        exige(0 <= a && a < z && z <= dur + .5)
        const fin = Math.min(z, dur, a + libre)
        if (fin > a) {
          tramos.push([a, fin])
          libre -= fin - a
        }
      }
      for (const [a, z] of tramos.sort((x, y) => x[0] - y[0] || x[1] - y[1])) {
        if (unidos.length && a <= unidos.at(-1)[1] + .00001) unidos.at(-1)[1] = Math.max(unidos.at(-1)[1], z)
        else unidos.push([a, z])
      }
      if (event === 'pause' && pos >= dur - .001 && unidos.length) {
        const margen = Math.min(.04, dur * .01)
        if (unidos[0][0] <= margen) unidos[0][0] = 0
        if (dur - unidos.at(-1)[1] <= margen) unidos.at(-1)[1] = dur
      }
      s.ranges = unidos
      relojes.sesion = [l.rev, now, rate, Math.min(libre, 10)]
    } else if (event === 'play') {
      const tarde = now - (relojes.margen ?? -Infinity) >= 30
      if (tarde) relojes.margen = now
      relojes.sesion = [l.rev, now, rate, tarde ? 2 : 0]
    } else if (!activo && event === 'tick') relojes.sesion = [l.rev, now, rate, 0]
    if (event === 'pause' || event === 'seek') delete relojes.sesion
    s.pos = pos
  }
  const cerrado = (l, s) => s.passed || s.tries >= l.maxTries
  function revision(l, s) {
    const a = s.lastAnswers || []
    if (!cerrado(l, s) || a.length !== l.quiz.length) return []
    return l.quiz.map((q, i) => ({answer: a[i], correct: a[i] === q.right, why: q.why}))
  }
  function calificar(l, s, p) {
    const qs = l.quiz, practica = p.practice === true, a = p.answers
    if (!practica) {
      exige(entero(p.attempt) && p.attempt > 0, 'Actualiza la lección para enviar el cuestionario.', 409)
      if (p.attempt === s.tries && JSON.stringify(s.lastAnswers) === JSON.stringify(a)) return {practiceScore: null, duplicate: true, review: revision(l, s)}
      exige(p.attempt === s.tries + 1, 'Ya se registró otra entrega. Actualiza la lección.', 409)
    }
    exige(qs.length && cerrado(l, s) === practica, 'El cuestionario no está disponible en este modo.', 409)
    exige(Array.isArray(a) && a.length === qs.length && a.every((x, i) => entero(x) && x >= 0 && x < qs[i].o.length))
    const bien = qs.filter((q, i) => a[i] === q.right).length, score = Math.round(1000 * bien / qs.length) / 10
    const passed = !l.quizMin && qs.length === 3 ? bien >= 2 : 100 * bien >= (l.quizMin || 70) * qs.length
    if (!practica) {
      s.firstQuiz ??= score
      Object.assign(s, {tries: s.tries + 1, score, passed, lastAnswers: a})
    }
    const r = {practiceScore: practica ? score : null}
    if (practica || cerrado(l, s)) {
      r.why = qs.map(q => q.why)
      r[practica ? 'practiceReview' : 'review'] = qs.map((q, i) => ({answer: a[i], correct: a[i] === q.right, why: q.why}))
    }
    return r
  }
  function cifras(l, s) {
    const seg = s.ranges.reduce((t, [a, z]) => t + z - a, 0)
    const percent = l.duration ? Math.min(100, Math.trunc(100 * seg / l.duration + 1e-7)) : 0
    const story = l.week21 ? resumenSimulador(l, s) : null, casePassed = story ? oficial(s) === 'pass' : true
    return {pos: s.pos, percent, passed: s.passed, score: s.score, firstQuiz: s.firstQuiz ?? null, tries: s.tries, maxTries: l.maxTries,
      choice: s.choice, casePassed, done: percent >= l.watchMin && casePassed && (!l.quiz.length || s.passed), story}
  }
  function visible(l, s) {
    const {correctChoice, steps, scenario, ...resto} = l
    return {...resto, ...cifras(l, s), review: revision(l, s), case: [], saved: s.saved ?? false, notes: s.notes ?? [],
      challenge: s.challenge ?? '', challengeAt: s.challengeAt ?? 0, quiz: l.quiz.map(({q, o}) => ({q, o}))}
  }

  function atender(ruta, p) {
    if (ruta === '/login') {
      const nombre = propio(String(p.user ?? '').trim().replace(/\s+/g, ' ').slice(0, 60))
      exige(nombre, 'Escribe tu nombre.')
      datos = {alumno: nombre, avance: {}, certificado: null}
      opciones.guardar?.(datos)
      return {}
    }
    if (ruta === '/salir') {
      datos = {alumno: '', avance: {}, certificado: null}
      opciones.guardar?.(null)
      return {}
    }
    exige(datos.alumno, 'Escribe tu nombre para entrar.', 401)
    if (ruta === '/aula') {
      const ult = curso.items.map(l => [estado(l).studyAt ?? 0, l.id]).filter(x => x[0]).sort((a, b) => b[0] - a[0])[0]
      return {...curso, issued: !!datos.certificado, issuedOn: datos.certificado?.issued, admin: false, user: propio(datos.alumno), account: 'demo', last: ult ? ult[1] : '',
        items: curso.items.map(l => visible(l, estado(l)))}
    }
    if (ruta === '/ayuda') return {}
    if (ruta === '/certificado') {
      exige(curso.items.every(l => cifras(l, estado(l)).done), 'Completa los videos y aprueba los cuestionarios y casos obligatorios.', 403)
      if (!datos.certificado) {
        exige(entero(p.rating) && p.rating >= 1 && p.rating <= 4, 'Elige una carita para ver tu certificado.')
        const f = new Date(hoy() * 1000), dos = n => String(n).padStart(2, '0')
        datos.certificado = {code: 'MUESTRA', name: datos.alumno, title: curso.name, teacher: curso.teacher,
          issued: f.getFullYear() + '-' + dos(f.getMonth() + 1) + '-' + dos(f.getDate())}
        opciones.guardar?.(datos)
      }
      return {...datos.certificado, name: propio(datos.certificado.name)}
    }
    const l = curso.items.find(x => x.id === p.id)
    exige(l && l.rev === p.rev, 'La lección cambió. Actualiza la página.', 409)
    const s = estado(l)
    if (ruta === '/cuaderno') {
      exige(p.op === 'guardar' && typeof p.saved === 'boolean', 'Operación no válida.')
      s.saved = p.saved
      guardar(l, s)
      return {saved: s.saved, notes: [], challenge: '', challengeAt: 0}
    }
    if (ruta === '/quiz' && l.chapterTest) {
      const faltan = curso.items.some(x => x.chapter === l.chapter && cifras(x, estado(x)).percent < x.watchMin)
      exige(!faltan, 'Completa los videos del capítulo antes de responder el test.', 409)
    }
    if (ruta === '/semana21') {
      const propio = cifras(l, s)
      exige(l.week21 && propio.percent >= l.watchMin && s.passed && curso.items.every(x => x === l || cifras(x, estado(x)).done),
        'Completa las lecciones antes del simulador final.', 409)
      const data = simulador(l, s, p)
      if (p.op === 'confirm' && s.week21.mode === 'graded') s.studyAt = hoy()
      if (!['resume', 'history', undefined].includes(p.op)) guardar(l, s)
      return {status: cifras(l, s), data}
    }
    const visto = s.ranges.reduce((t, [a, z]) => t + z - a, 0), hechos = s.tries
    let extra = {}
    if (ruta === '/avance') mirar(l, s, p)
    else if (ruta === '/quiz') extra = calificar(l, s, p)
    else exige(false, 'Acción desconocida.', 404)
    if (s.ranges.reduce((t, [a, z]) => t + z - a, 0) > visto + 1e-6 || s.tries > hechos) s.studyAt = hoy()
    guardar(l, s)
    return {...cifras(l, s), ...extra}
  }
  return copiaSegura
  function copiaSegura(ruta, p) {
    return copia(atender(ruta, p || {}))
  }
}
if (typeof module !== 'undefined') module.exports = {crearAula}
