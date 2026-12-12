import { useMemo, useState } from 'react'
import {
  MapPin, Clock, MessageCircle, Check, Plus, Minus, ShoppingBag,
  CalendarDays, User, Phone, Copy, CheckCheck, Trash2, ChevronRight,
  Bike, Store, CreditCard, Banknote, QrCode, X, Sparkles, ArrowLeft
} from 'lucide-react'
import { NICHOS } from '../data/empresas'
import { BRL, maskPhone, formatDateBR, todayISO, bookedSlots, loadDisabled, saveRegistro, openWhatsApp, onlyDigits } from '../utils/helpers'

function initials(nome) {
  return nome.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase()
}

function contrastText(hex = '#ffffff') {
  const value = String(hex).replace('#', '')
  if (!/^[\da-f]{6}$/i.test(value)) return '#111827'
  const [r, g, b] = [0, 2, 4].map(i => parseInt(value.slice(i, i + 2), 16))
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.58 ? '#111827' : '#ffffff'
}

export default function Vitrine({ empresa }) {
  const nicho = NICHOS[empresa.nicho] || NICHOS.loja
  const isAgendamento = nicho.tipo === 'agendamento'
  const brand = empresa.corPrincipal || '#111827'
  const secondary = empresa.corSecundaria || '#111827'
  const tertiary = empresa.corTerciaria || '#fafafa'
  const disabled = loadDisabled()[empresa.slug] || { items: [], horarios: [] }
  const disabledItems = new Set(disabled.items || [])
  const disabledSlots = new Set(disabled.horarios || [])

  // ── estado agendamento ──
  const [selected, setSelected] = useState([]) // ids
  const [data, setData] = useState(todayISO())
  const [horario, setHorario] = useState('')
  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [obs, setObs] = useState('')
  const [sentAg, setSentAg] = useState(false)

  // ── estado cardápio ──
  const [cart, setCart] = useState({}) // id -> qty
  const [adicionaisSel, setAdicionaisSel] = useState({}) // id -> qty
  const [cartOpen, setCartOpen] = useState(false)
  const [entrega, setEntrega] = useState('retirada')
  const [endereco, setEndereco] = useState('')
  const [pagamento, setPagamento] = useState('pix')
  const [trocoPara, setTrocoPara] = useState('')
  const [nomeC, setNomeC] = useState('')
  const [telC, setTelC] = useState('')
  const [obsC, setObsC] = useState('')
  const [copied, setCopied] = useState(false)
  const [sentCard, setSentCard] = useState(false)
  const [catAtiva, setCatAtiva] = useState(empresa.categorias[0]?.nome || '')

  const allItems = useMemo(
    () => empresa.categorias.flatMap(c => c.itens.map(i => ({ ...i, categoria: c.nome }))),
    [empresa]
  )
  const byId = useMemo(() => Object.fromEntries(allItems.map(i => [i.id, i])), [allItems])

  // agendamento
  const selItems = selected.map(id => byId[id]).filter(Boolean)
  const totalAg = selItems.reduce((s, i) => s + Number(i.preco || 0), 0)
  const bookingStep = selected.length === 0 ? 0 : !horario ? 1 : 2
  const ocupados = useMemo(() => new Set(bookedSlots(empresa.slug, data)), [empresa.slug, data])

  // cardápio
  const cartLines = Object.entries(cart).filter(([, q]) => q > 0).map(([id, q]) => ({ item: byId[id], qty: q })).filter(l => l.item)
  const subtotal = cartLines.reduce((s, l) => s + l.item.preco * l.qty, 0)
  const adicTotal = (empresa.adicionais || []).reduce((s, a) => s + (adicionaisSel[a.id] || 0) * a.preco, 0)
  const taxa = entrega === 'entrega' ? Number(empresa.taxaEntrega || 0) : 0
  const total = subtotal + adicTotal + taxa
  const cartCount = cartLines.reduce((s, l) => s + l.qty, 0) + Object.values(adicionaisSel).reduce((s, q) => s + q, 0)
  const troco = trocoPara ? Number(String(trocoPara).replace(',', '.')) - total : null

  function toggleService(id) {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }
  function setQty(id, delta) {
    setCart(prev => {
      const q = Math.max(0, (prev[id] || 0) + delta)
      const next = { ...prev, [id]: q }
      if (q === 0) delete next[id]
      return next
    })
  }

  function confirmarAgendamento() {
    if (!selItems.length || !data || !horario || !nome.trim() || onlyDigits(telefone).length < 10) return
    const linhas = selItems.map(i => `• ${i.nome} — ${BRL(i.preco)}`).join('\n')
    const msg =
`📅 *NOVO AGENDAMENTO — ${empresa.nome}*

👤 *Cliente:* ${nome.trim()}
📱 *Telefone:* ${telefone}
🗓️ *Data:* ${formatDateBR(data)} às ${horario}

💈 *Serviços escolhidos:*
${linhas}

💰 *Total estimado:* ${BRL(totalAg)}${obs.trim() ? `\n\n📝 *Obs.:* ${obs.trim()}` : ''}

— Enviado pela Vitrine Smart Local`
    saveRegistro({ tipo: 'agendamento', empresaSlug: empresa.slug, empresaNome: empresa.nome, nome: nome.trim(), telefone, data, horario, servicos: selItems.map(i => i.nome), total: totalAg })
    openWhatsApp(empresa.whatsapp, msg)
    setSentAg(true)
  }

  function confirmarPedido() {
    if (!cartLines.length || !nomeC.trim() || onlyDigits(telC).length < 10) return
    if (entrega === 'entrega' && !endereco.trim()) return
    const linhas = cartLines.map(l => `• ${l.qty}x ${l.item.nome} — ${BRL(l.item.preco * l.qty)}`).join('\n')
    const adics = (empresa.adicionais || []).filter(a => (adicionaisSel[a.id] || 0) > 0)
      .map(a => `• ${adicionaisSel[a.id]}x Adicional: ${a.nome} — ${BRL(a.preco * adicionaisSel[a.id])}`).join('\n')
    const pagTxt = pagamento === 'pix' ? 'Pix' : pagamento === 'cartao' ? 'Cartão' : `Dinheiro${troco !== null && troco >= 0 ? ` (troco p/ ${BRL(Number(String(trocoPara).replace(',', '.')))}: ${BRL(troco)})` : ''}`
    const msg =
`🛒 *NOVO PEDIDO — ${empresa.nome}*

👤 *Cliente:* ${nomeC.trim()}
📱 *Telefone:* ${telC}

🍽️ *Itens:*
${linhas}${adics ? `\n\n➕ *Adicionais:*\n${adics}` : ''}

🚚 *Entrega:* ${entrega === 'entrega' ? `Sim — ${endereco.trim()} (taxa ${BRL(taxa)})` : 'Retirada no local'}
💳 *Pagamento:* ${pagTxt}

💰 *Subtotal:* ${BRL(subtotal + adicTotal)}
💰 *TOTAL:* ${BRL(total)}${obsC.trim() ? `\n\n📝 *Obs.:* ${obsC.trim()}` : ''}

— Enviado pela Vitrine Smart Local`
    saveRegistro({ tipo: 'pedido', empresaSlug: empresa.slug, empresaNome: empresa.nome, nome: nomeC.trim(), telefone: telC, entrega, endereco: entrega === 'entrega' ? endereco.trim() : '', pagamento: pagTxt, itens: cartLines.map(l => `${l.qty}x ${l.item.nome}`), total })
    openWhatsApp(empresa.whatsapp, msg)
    setSentCard(true)
  }

  function copyPix() {
    const chave = empresa.chavePix || empresa.whatsapp
    navigator.clipboard?.writeText(chave).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const inputCls = "w-full rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-[15px] outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition"
  const labelCls = "mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-gray-700"

  return (
    <div className="min-h-dvh pb-32" style={{ '--brand': brand, '--brand-soft': tertiary, backgroundColor: tertiary }}>
      {/* ── HERO ── */}
      <header className="relative isolate overflow-hidden" style={{ backgroundColor: secondary }}>
        {empresa.heroImage && <img src={empresa.heroImage} alt={`${empresa.nome} — imagem de apresentação`} className="absolute inset-0 h-full w-full object-cover object-center" fetchPriority="high" />}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/25" />
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-25 blur-3xl" style={{ background: brand }} />
        <div className="absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
        <div className="relative mx-auto max-w-2xl px-5 pb-8 pt-6 text-white">
          <a href="/" className="mb-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-white/70 hover:text-white">
            <ArrowLeft size={15} /> Todas as lojas
          </a>
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl text-2xl font-black text-black shadow-lg" style={{ background: brand }}>
              {initials(empresa.nome)}
            </div>
            <div className="min-w-0">
              <h1 className="font-display truncate text-[26px] font-extrabold leading-tight">{empresa.nome}</h1>
              <p className="text-[14px] text-white/75">{empresa.slogan}</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2 text-[12.5px]">
            {empresa.demo ? <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur"><MapPin size={13} /> {empresa.endereco}</span> : <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(empresa.endereco)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur transition hover:bg-white/20"><MapPin size={13} /> {empresa.endereco}</a>}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur"><Clock size={13} /> {empresa.horarioFuncionamento}</span>
            {empresa.tempoEntrega && <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur"><Bike size={13} /> {empresa.tempoEntrega}</span>}
          </div>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a href={isAgendamento ? '#booking-services' : '#menu-categories'} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px] font-extrabold text-gray-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-gray-100 active:scale-95">
              {isAgendamento ? <CalendarDays size={17}/> : <ShoppingBag size={17}/>} {isAgendamento ? 'Agendar horário' : 'Ver cardápio'} <ChevronRight size={15}/>
            </a>
            <a href={`https://wa.me/${onlyDigits(empresa.whatsapp).startsWith('55') ? onlyDigits(empresa.whatsapp) : `55${onlyDigits(empresa.whatsapp)}`}`} target="_blank" rel="noreferrer"
               className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-[13px] font-bold text-white backdrop-blur transition hover:bg-white/20 active:scale-95">
              <MessageCircle size={17} /> Falar no WhatsApp
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4">
        {isAgendamento ? (
          <>
            {/* Progresso do agendamento */}
            <ol aria-label="Etapas do agendamento" className="mt-5 flex items-center rounded-2xl border border-gray-100 bg-white px-3 py-3 shadow-sm sm:px-5">
              {[{ label: 'Serviços' }, { label: 'Data e horário' }, { label: 'Seus dados' }].map((step, index) => (
                <li key={step.label} aria-current={bookingStep === index ? 'step' : undefined} className="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-2">
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-extrabold transition ${index < bookingStep ? 'bg-emerald-600 text-white' : index === bookingStep ? 'bg-gray-950 text-white' : 'bg-gray-100 text-gray-400'}`}>
                    {index < bookingStep ? <Check size={14} strokeWidth={3} /> : index + 1}
                  </span>
                  <span className={`truncate text-[10px] font-bold sm:text-[12px] ${index === bookingStep ? 'text-gray-950' : 'text-gray-400'}`}>{step.label}</span>
                  {index < 2 && <span className="mx-1 h-px min-w-2 flex-1 bg-gray-200 sm:mx-2" />}
                </li>
              ))}
            </ol>

            {/* ── AGENDAMENTO ── */}
            <section id="booking-services" className="animate-rise scroll-mt-24 pt-6">
              <h2 className="font-display flex items-center gap-2 text-lg font-bold"><Sparkles size={19} style={{ color: brand }} /> Escolha os serviços</h2>
              <p className="mt-1 text-[13.5px] text-gray-500">Toque para selecionar um ou mais serviços.</p>

              {empresa.categorias.map(cat => (
                <div key={cat.nome} className="mt-5">
                  <h3 className="mb-2 text-[12px] font-bold uppercase tracking-widest text-gray-400">{cat.nome}</h3>
                  <div className="space-y-2.5">
                    {cat.itens.map(item => {
                      const off = disabledItems.has(item.id)
                      const active = selected.includes(item.id)
                      return (
                        <button key={item.id} disabled={off} onClick={() => toggleService(item.id)}
                          style={active ? { borderColor: brand, boxShadow: `0 0 0 2px ${brand}20` } : undefined}
                          className={`flex w-full items-center gap-3 rounded-2xl border bg-white p-4 text-left transition duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] ${off ? 'opacity-40' : ''} ${active ? 'shadow-md' : 'border-gray-100 shadow-sm'}`}>
                          <span className={`relative grid shrink-0 place-items-center overflow-hidden transition ${item.imagem ? 'h-12 w-12 rounded-xl bg-gray-100' : 'h-6 w-6 rounded-full border-2'}`}>
                            {item.imagem && <img src={item.imagem} alt={`Referência visual: ${item.nome}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
                            <span style={active ? { borderColor: brand, backgroundColor: brand, color: contrastText(brand) } : undefined} className={`relative z-10 grid h-5 w-5 place-items-center rounded-full border-2 shadow-sm transition ${active ? '' : 'border-gray-300 bg-white/90 text-transparent'}`}>
                              <Check size={12} strokeWidth={3} />
                            </span>
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[15px] font-semibold leading-snug">{item.nome} {off && <span className="ml-1 text-[11px] font-bold text-red-500">INDISPONÍVEL</span>}</span>
                            <span className="mt-0.5 block text-[13px] text-gray-500">{item.descricao}{item.duracao ? ` · ${item.duracao}` : ''}</span>
                          </span>
                          <span className="shrink-0 text-[15px] font-extrabold" style={{ color: brand }}>{BRL(item.preco)}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
              {selItems.length > 0 && (
                <div className="mt-4 rounded-2xl border border-gray-100 bg-gray-50 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div><p className="text-[13px] font-extrabold">Resumo da seleção</p><p className="mt-0.5 text-[11px] text-gray-500">{selItems.length} {selItems.length === 1 ? 'serviço escolhido' : 'serviços escolhidos'}</p></div>
                    <span className="shrink-0 text-[15px] font-extrabold" style={{ color: brand }}>{BRL(totalAg)}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">{selItems.map(item => <span key={item.id} className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-gray-600">{item.nome}</span>)}</div>
                </div>
              )}
            </section>

            <section className="mt-8 rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
              <h2 className="font-display flex items-center gap-2 text-lg font-bold"><CalendarDays size={19} style={{ color: brand }} /> Data e horário</h2>
              <label className={`${labelCls} mt-4`}>Escolha a data</label>
              <input type="date" min={todayISO()} value={data} onChange={e => { setData(e.target.value); setHorario('') }} className={inputCls} />
              <label className={`${labelCls} mt-4`}>Horários disponíveis</label>
              <div className="grid grid-cols-4 gap-2">
                {(empresa.horarios || []).map(h => {
                  const blocked = ocupados.has(h) || disabledSlots.has(h)
                  const active = horario === h
                  return (
                    <button key={h} disabled={blocked} onClick={() => setHorario(h)}
                      className={`rounded-xl py-2.5 text-[13.5px] font-semibold transition active:scale-95 ${blocked ? 'bg-gray-100 text-gray-300 line-through' : active ? 'bg-gray-900 text-white shadow' : 'bg-gray-50 text-gray-800 hover:bg-gray-100'}`}>
                      {h}
                    </button>
                  )
                })}
              </div>
              {(empresa.horarios || []).length > 0 && !(empresa.horarios || []).some(h => !ocupados.has(h) && !disabledSlots.has(h)) && <p className="mt-3 rounded-xl bg-amber-50 px-3 py-2.5 text-[12px] font-semibold text-amber-800">Todos os horários desta data estão ocupados. Escolha outra data para continuar.</p>}
              {horario && <p className="mt-3 flex items-center gap-1.5 text-[13px] font-semibold text-emerald-600"><CheckCheck size={15} /> {formatDateBR(data)} às {horario} selecionado</p>}
            </section>

            <section className="mt-4 rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
              <h2 className="font-display flex items-center gap-2 text-lg font-bold"><User size={19} style={{ color: brand }} /> Seus dados</h2>
              <label className={`${labelCls} mt-4`}>Nome completo</label>
              <input value={nome} onChange={e => setNome(e.target.value)} placeholder="Ex.: Maria Silva" className={inputCls} autoComplete="name" />
              <label className={`${labelCls} mt-4`}><Phone size={13} /> WhatsApp / Telefone</label>
              <input value={telefone} onChange={e => setTelefone(maskPhone(e.target.value))} placeholder="(11) 99999-9999" inputMode="tel" className={inputCls} autoComplete="tel" />
              <label className={`${labelCls} mt-4`}>Observações (opcional)</label>
              <textarea value={obs} onChange={e => setObs(e.target.value)} rows={2} placeholder="Ex.: prefiro o barbeiro João" className={inputCls} />
            </section>

            <div className="sticky bottom-4 mt-6">
              <button onClick={confirmarAgendamento} disabled={!selItems.length || !horario || !nome.trim() || onlyDigits(telefone).length < 10}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25d366] py-4 text-[16px] font-extrabold text-white shadow-xl shadow-emerald-500/25 transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40">
                <MessageCircle size={20} /> Confirmar e Enviar no WhatsApp {selItems.length > 0 && `· ${BRL(totalAg)}`}
              </button>
              {sentAg && <p className="animate-pop mt-3 text-center text-[13px] font-semibold text-emerald-600">✅ Agendamento registrado! Abrimos o WhatsApp para confirmar.</p>}
            </div>
          </>
        ) : (
          <>
            {/* ── CARDÁPIO ── */}
            <div id="menu-categories" className="sticky top-0 z-20 -mx-4 mt-0 scroll-mt-20 bg-[#fafafa]/90 px-4 pb-2 pt-4 backdrop-blur">
              <div className="no-scrollbar flex gap-2 overflow-x-auto">
                {empresa.categorias.map(c => (
                  <button key={c.nome} onClick={() => { setCatAtiva(c.nome); document.getElementById(`cat-${c.nome}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}
                    className={`shrink-0 rounded-full px-4 py-2 text-[13.5px] font-bold transition active:scale-95 ${catAtiva === c.nome ? 'bg-gray-900 text-white' : 'bg-white text-gray-600 shadow-sm'}`}>
                    {c.nome}
                  </button>
                ))}
              </div>
            </div>

            {empresa.categorias.map(cat => (
              <section key={cat.nome} id={`cat-${cat.nome}`} className="scroll-mt-24 pt-5">
                <h2 className="font-display mb-2.5 text-lg font-bold">{cat.nome}</h2>
                <div className="space-y-2.5">
                  {cat.itens.map(item => {
                    const off = disabledItems.has(item.id)
                    const q = cart[item.id] || 0
                    return (
                      <div key={item.id} className={`flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm ${off ? 'opacity-40' : ''}`}>
                        <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-gray-50 text-2xl">{item.imagem ? <img src={item.imagem} alt={`Imagem de ${item.nome}`} loading="lazy" className="h-full w-full object-cover" /> : item.emoji || '🍽️'}</span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[15px] font-semibold leading-snug">{item.nome} {off && <span className="text-[11px] font-bold text-red-500">ESGOTADO</span>}</p>
                          <p className="mt-0.5 line-clamp-2 text-[13px] text-gray-500">{item.descricao}</p>
                          <p className="mt-1 text-[15px] font-extrabold" style={{ color: brand }}>{BRL(item.preco)}</p>
                        </div>
                        {q === 0 ? (
                          <button disabled={off} onClick={() => setQty(item.id, 1)}
                            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gray-900 text-white shadow active:scale-90 transition disabled:opacity-30">
                            <Plus size={20} strokeWidth={2.5} />
                          </button>
                        ) : (
                          <div className="flex shrink-0 items-center gap-1 rounded-full bg-gray-900 p-1 text-white">
                            <button onClick={() => setQty(item.id, -1)} className="grid h-8 w-8 place-items-center rounded-full bg-white/15 active:scale-90"><Minus size={16} /></button>
                            <span className="w-6 text-center text-[15px] font-extrabold">{q}</span>
                            <button onClick={() => setQty(item.id, 1)} className="grid h-8 w-8 place-items-center rounded-full bg-white/15 active:scale-90"><Plus size={16} /></button>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </section>
            ))}

            {/* barra flutuante do carrinho */}
            {cartCount > 0 && (
              <button onClick={() => setCartOpen(true)}
                className="animate-pop fixed bottom-4 left-1/2 z-30 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between rounded-2xl bg-gray-900 px-5 py-4 text-white shadow-2xl active:scale-[0.98]">
                <span className="flex items-center gap-2 font-bold"><ShoppingBag size={19} /> Ver pedido <span className="rounded-full bg-white/20 px-2 py-0.5 text-[12px]">{cartCount}</span></span>
                <span className="font-extrabold">{BRL(total)}</span>
              </button>
            )}

            {/* ── DRAWER DO CARRINHO ── */}
            {cartOpen && (
              <div className="fixed inset-0 z-40">
                <div className="animate-fade absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
                <div className="animate-slide-up absolute inset-x-0 bottom-0 max-h-[92dvh] overflow-y-auto rounded-t-3xl bg-white p-5 pb-8">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-display text-xl font-extrabold">Seu pedido</h2>
                    <button onClick={() => setCartOpen(false)} className="grid h-9 w-9 place-items-center rounded-full bg-gray-100"><X size={18} /></button>
                  </div>

                  {cartLines.map(({ item, qty }) => (
                    <div key={item.id} className="flex items-center gap-3 border-b border-gray-50 py-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-lg bg-gray-50 text-xl">{item.imagem ? <img src={item.imagem} alt="" loading="lazy" className="h-full w-full object-cover" /> : item.emoji || '🍽️'}</span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[14.5px] font-semibold">{item.nome}</p>
                        <p className="text-[13px] text-gray-500">{BRL(item.preco)} cada</p>
                      </div>
                      <div className="flex items-center gap-1 rounded-full bg-gray-100 p-1">
                        <button onClick={() => setQty(item.id, -1)} className="grid h-7 w-7 place-items-center rounded-full bg-white shadow-sm"><Minus size={14} /></button>
                        <span className="w-6 text-center text-[14px] font-bold">{qty}</span>
                        <button onClick={() => setQty(item.id, 1)} className="grid h-7 w-7 place-items-center rounded-full bg-white shadow-sm"><Plus size={14} /></button>
                      </div>
                      <span className="w-16 text-right text-[14px] font-bold">{BRL(item.preco * qty)}</span>
                    </div>
                  ))}

                  {(empresa.adicionais || []).length > 0 && (
                    <div className="mt-5">
                      <h3 className="text-[13px] font-bold uppercase tracking-wider text-gray-400">Adicionais</h3>
                      <div className="mt-2 space-y-2">
                        {empresa.adicionais.map(a => {
                          const q = adicionaisSel[a.id] || 0
                          return (
                            <div key={a.id} className="flex items-center justify-between rounded-xl bg-gray-50 px-3 py-2.5">
                              <span className="text-[14px] font-medium">{a.nome} <span className="text-gray-400">+{BRL(a.preco)}</span></span>
                              <div className="flex items-center gap-1">
                                <button onClick={() => setAdicionaisSel(p => ({ ...p, [a.id]: Math.max(0, q - 1) }))} className="grid h-7 w-7 place-items-center rounded-full bg-white shadow-sm"><Minus size={13} /></button>
                                <span className="w-5 text-center text-[13px] font-bold">{q}</span>
                                <button onClick={() => setAdicionaisSel(p => ({ ...p, [a.id]: q + 1 }))} className="grid h-7 w-7 place-items-center rounded-full bg-white shadow-sm"><Plus size={13} /></button>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  <h3 className="mt-6 text-[13px] font-bold uppercase tracking-wider text-gray-400">Entrega ou retirada</h3>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button onClick={() => setEntrega('retirada')} className={`flex items-center justify-center gap-2 rounded-xl py-3 text-[14px] font-bold ${entrega === 'retirada' ? 'bg-gray-900 text-white' : 'bg-gray-50'}`}><Store size={16} /> Retirada</button>
                    <button onClick={() => setEntrega('entrega')} className={`flex items-center justify-center gap-2 rounded-xl py-3 text-[14px] font-bold ${entrega === 'entrega' ? 'bg-gray-900 text-white' : 'bg-gray-50'}`}><Bike size={16} /> Entrega · {BRL(empresa.taxaEntrega || 0)}</button>
                  </div>
                  {entrega === 'entrega' && (
                    <input value={endereco} onChange={e => setEndereco(e.target.value)} placeholder="Endereço completo (rua, número, bairro)" className={`${inputCls} mt-2`} />
                  )}

                  <h3 className="mt-6 text-[13px] font-bold uppercase tracking-wider text-gray-400">Pagamento</h3>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {[
                      { id: 'pix', label: 'Pix', icon: QrCode },
                      { id: 'cartao', label: 'Cartão', icon: CreditCard },
                      { id: 'dinheiro', label: 'Dinheiro', icon: Banknote },
                    ].map(p => (
                      <button key={p.id} onClick={() => setPagamento(p.id)} className={`flex flex-col items-center gap-1 rounded-xl py-3 text-[13px] font-bold ${pagamento === p.id ? 'bg-gray-900 text-white' : 'bg-gray-50'}`}>
                        <p.icon size={18} /> {p.label}
                      </button>
                    ))}
                  </div>
                  {pagamento === 'pix' && (
                    <div className="mt-2 flex items-center gap-2 rounded-xl bg-emerald-50 p-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-[12px] font-semibold text-emerald-700">Chave Pix</p>
                        <p className="truncate text-[13.5px] font-bold">{empresa.chavePix || empresa.whatsapp}</p>
                      </div>
                      <button onClick={copyPix} className="flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-[12.5px] font-bold text-white active:scale-95">
                        {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copiado!' : 'Copiar'}
                      </button>
                    </div>
                  )}
                  {pagamento === 'dinheiro' && (
                    <div className="mt-2">
                      <input value={trocoPara} onChange={e => setTrocoPara(e.target.value.replace(/[^\d.,]/g, ''))} placeholder="Troco para quanto? (ex.: 100)" inputMode="decimal" className={inputCls} />
                      {troco !== null && troco >= 0 && <p className="mt-1.5 text-[13px] font-semibold text-emerald-600">Troco: {BRL(troco)}</p>}
                    </div>
                  )}

                  <h3 className="mt-6 text-[13px] font-bold uppercase tracking-wider text-gray-400">Seus dados</h3>
                  <input value={nomeC} onChange={e => setNomeC(e.target.value)} placeholder="Seu nome" className={`${inputCls} mt-2`} autoComplete="name" />
                  <input value={telC} onChange={e => setTelC(maskPhone(e.target.value))} placeholder="Seu WhatsApp (11) 99999-9999" inputMode="tel" className={`${inputCls} mt-2`} autoComplete="tel" />
                  <textarea value={obsC} onChange={e => setObsC(e.target.value)} rows={2} placeholder="Observações (opcional)" className={`${inputCls} mt-2`} />

                  <div className="mt-5 space-y-1.5 rounded-2xl bg-gray-50 p-4 text-[14px]">
                    <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span className="font-semibold">{BRL(subtotal + adicTotal)}</span></div>
                    {taxa > 0 && <div className="flex justify-between"><span className="text-gray-500">Taxa de entrega</span><span className="font-semibold">{BRL(taxa)}</span></div>}
                    <div className="flex justify-between border-t border-gray-200 pt-2 text-[16px]"><span className="font-bold">Total</span><span className="font-extrabold" style={{ color: brand }}>{BRL(total)}</span></div>
                  </div>

                  <button onClick={confirmarPedido} disabled={!cartLines.length || !nomeC.trim() || onlyDigits(telC).length < 10 || (entrega === 'entrega' && !endereco.trim())}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25d366] py-4 text-[16px] font-extrabold text-white shadow-xl shadow-emerald-500/25 transition active:scale-[0.98] disabled:opacity-40">
                    <MessageCircle size={20} /> Confirmar e Enviar no WhatsApp
                  </button>
                  {sentCard && <p className="animate-pop mt-3 text-center text-[13px] font-semibold text-emerald-600">✅ Pedido registrado! Abrimos o WhatsApp para confirmar.</p>}
                  <button onClick={() => { setCart({}); setAdicionaisSel({}) }} className="mt-3 flex w-full items-center justify-center gap-1.5 text-[13px] font-semibold text-red-500"><Trash2 size={14} /> Limpar pedido</button>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* rodapé */}
      <footer className="mx-auto mt-10 max-w-2xl px-5 pb-6 text-center text-[12px] text-gray-400">
        <p>Feito com ❤️ pela Vitrine Smart Local · Agendamento e pedidos pelo WhatsApp</p>
        <a href="/painel" className="mt-1 inline-flex items-center gap-1 font-semibold hover:text-gray-600">Área do lojista <ChevronRight size={12} /></a>
      </footer>
    </div>
  )
}
