// Une la pantalla del aula con sus reglas. Todo queda en este navegador.
const GUARDADO = 'dov-demo-1'
let memoria = null
const aulaLista = (async () => {
  const [curso, contenido] = await Promise.all(['curso.json?v=828f1b63d8', 'simulador.json?v=828f1b63d8'].map(f => fetch(f).then(r => {
    if (!r.ok) throw Error('No se pudo cargar el curso. Actualiza la página.')
    return r.json()
  })))
  try {memoria = JSON.parse(localStorage.getItem(GUARDADO))} catch {}
  return crearAula(curso, contenido, {datos: memoria || undefined, guardar(datos) {
    try {datos ? localStorage.setItem(GUARDADO, JSON.stringify(datos)) : localStorage.removeItem(GUARDADO)} catch {}
  }})
})()
async function aulaFetch(ruta, opciones = {}) {
  const aula = await aulaLista
  try {
    const cuerpo = aula(ruta, JSON.parse(opciones.body || '{}'))
    return {ok: true, status: 200, json: async () => cuerpo}
  } catch (e) {
    return {ok: false, status: e.codigo || 500, json: async () => ({error: e.message})}
  }
}
// El video se guarda en memoria para poder avanzar y retroceder en cualquier navegador.
const videosListos = {}
function traerVideo(id) {
  return videosListos[id] ??= fetch('archivo/' + id + '.mp4').then(r => r.ok ? r.blob() : Promise.reject(Error('Sin video'))).then(b => {
    const url = URL.createObjectURL(b)
    videosListos[id].url = url
    return url
  }).catch(e => {
    delete videosListos[id]
    throw e
  })
}
const rutaVideo = id => videosListos[id]?.url || 'archivo/' + id + '.mp4'
// El simulador vive en su propio marco y conversa con el aula por mensajes.
addEventListener('message', async e => {
  if (!activeWeek || e.source !== activeWeek.frame.contentWindow || e.data?.dov !== 1) return
  const w = e.source, {n, act, params} = e.data
  if (act) return weekClose21(w, act)
  let r
  try {r = {ok: await weekApi21(w, params)}} catch (x) {r = {error: x.message}}
  w.postMessage({dov: 1, n, ...r}, '*')
})
