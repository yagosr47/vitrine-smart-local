// ── Utilitários ──────────────────────────────────────────────

export const BRL = (v) =>
  Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export function onlyDigits(s) {
  return String(s || '').replace(/\D/g, '')
}

export function maskPhone(v) {
  const d = onlyDigits(v).slice(0, 11)
  if (d.length <= 2) return d
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export function formatDateBR(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}

export function todayISO() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

// ── Base64 seguro para URL (suporta acentos) ─────────────────
export function encodeDemo(obj) {
  const json = JSON.stringify(obj)
  return btoa(unescape(encodeURIComponent(json)))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function decodeDemo(str) {
  try {
    let b64 = str.replace(/-/g, '+').replace(/_/g, '/')
    while (b64.length % 4) b64 += '='
    return JSON.parse(decodeURIComponent(escape(atob(b64))))
  } catch {
    return null
  }
}

// ── localStorage ─────────────────────────────────────────────
const LS_KEY = 'vitrine-smart:registros'

export function loadRegistros() {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || '[]') } catch { return [] }
}

export function saveRegistro(reg) {
  const all = loadRegistros()
  all.unshift({ ...reg, id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), criadoEm: new Date().toISOString(), dia: todayISO() })
  localStorage.setItem(LS_KEY, JSON.stringify(all.slice(0, 300)))
  return all
}

export function loadDisabled() {
  try { return JSON.parse(localStorage.getItem('vitrine-smart:disabled') || '{}') } catch { return {} }
}

export function saveDisabled(obj) {
  localStorage.setItem('vitrine-smart:disabled', JSON.stringify(obj))
}

export function bookedSlots(empresaSlug, dateISO) {
  const regs = loadRegistros()
  return regs
    .filter(r => r.empresaSlug === empresaSlug && r.tipo === 'agendamento' && r.data === dateISO)
    .map(r => r.horario)
}

export function buildWhatsAppUrl(phone, message) {
  const num = onlyDigits(phone)
  const full = num.startsWith('55') ? num : `55${num}`
  return `https://wa.me/${full}?text=${encodeURIComponent(message)}`
}

export function openWhatsApp(phone, message) {
  window.open(buildWhatsAppUrl(phone, message), '_blank', 'noopener,noreferrer')
}
