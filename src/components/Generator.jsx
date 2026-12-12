import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowUpRight, Check, Copy, Link2, MessageCircle, Plus, Shuffle, Sparkles, Trash2, WandSparkles } from 'lucide-react'
import { NICHOS } from '../data/empresas'
import { IMAGENS_REFERENCIA } from '../data/imagensReferencia'
import { encodeDemo, BRL, buildWhatsAppUrl, maskPhone, onlyDigits } from '../utils/helpers'

const OPTIONS = [
  { id:'barbearia', name:'Barbearia', emoji:'✂️', desc:'Cortes e horários' },
  { id:'salao', name:'Salão de beleza', emoji:'💇', desc:'Cabelos e finalização' },
  { id:'estetica', name:'Estética', emoji:'✨', desc:'Beleza e bem-estar' },
  { id:'clinica', name:'Clínica', emoji:'🩺', desc:'Consultas e cuidados' },
  { id:'petshop', name:'Pet Shop', emoji:'🐾', desc:'Banho e consultas' },
  { id:'lanchonete', name:'Lanchonete', emoji:'🍔', desc:'Lanches e entrega' },
  { id:'cafeteria', name:'Cafeteria', emoji:'☕', desc:'Cafés e acompanhamentos' },
  { id:'pizzaria', name:'Pizzaria', emoji:'🍕', desc:'Pizzas e delivery' },
]
const PALETTES = ['#000000','#1f2937','#6b7280','#ffffff','#dc2626','#d4a017','#2563eb','#10b981','#9333ea','#f97316']
function contrastText(hex = '#ffffff') {
  const value = String(hex).replace('#', '')
  if (!/^[\da-f]{6}$/i.test(value)) return '#111827'
  const [r, g, b] = [0, 2, 4].map(i => parseInt(value.slice(i, i + 2), 16))
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.58 ? '#111827' : '#ffffff'
}

function ColorPickerControl({ label, value, onChange }) {
  return <div>
    <span className="mb-2 block text-[13px] font-bold text-gray-700">{label}</span>
    <div className="rounded-2xl border border-gray-200 bg-gray-50/80 p-3">
      <div className="flex min-w-0 items-center gap-3">
        <label className="relative grid h-11 w-11 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-xl border-2 border-white shadow-md ring-1 ring-gray-200" style={{ backgroundColor: value }} title={`Escolher ${label.toLowerCase()} personalizada`}>
          <input type="color" value={value} onChange={e => onChange(e.target.value)} aria-label={`Escolher ${label.toLowerCase()} personalizada`} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
        </label>
        <span className="min-w-0 flex-1"><b className="block truncate text-[12px] font-bold text-gray-700">Personalizada</b><small className="block text-[10px] text-gray-400">Toque no quadrado para alterar</small></span>
        <code className="shrink-0 rounded-lg border border-gray-200 bg-white px-2 py-1.5 font-mono text-[11px] font-bold uppercase text-gray-600">{value}</code>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-2" role="group" aria-label={`Paleta de ${label.toLowerCase()}`}>
        {PALETTES.map(c => <button key={c} type="button" title={`Usar cor ${c}`} aria-label={`Selecionar cor ${c}`} aria-pressed={value.toLowerCase() === c.toLowerCase()} onClick={() => onChange(c)} className={`grid h-9 min-w-0 place-items-center rounded-xl border bg-white transition hover:-translate-y-0.5 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 ${value.toLowerCase() === c.toLowerCase() ? 'border-gray-500 ring-2 ring-gray-900/15 ring-offset-1' : 'border-gray-200'}`}><span className="h-6 w-6 rounded-full border border-black/10" style={{ backgroundColor: c }} /></button>)}
      </div>
    </div>
  </div>
}

export default function Generator() {
  const [nome, setNome] = useState('')
  const [nicho, setNicho] = useState('barbearia')
  const [whatsapp, setWhatsapp] = useState('')
  const [cor, setCor] = useState('#d4a017')
  const [corSecundaria, setCorSecundaria] = useState('#1f2937')
  const [corTerciaria, setCorTerciaria] = useState('#f3f4f6')
  const [items, setItems] = useState([{nome:'', preco:'', imagem:IMAGENS_REFERENCIA.barbearia[0].src}])
  const [heroImage, setHeroImage] = useState(IMAGENS_REFERENCIA.barbearia[0].src)
  const [link, setLink] = useState('')
  const [copied, setCopied] = useState(false)
  const agendamento = NICHOS[nicho]?.tipo === 'agendamento'
  const imagensAtivas = IMAGENS_REFERENCIA[nicho] || IMAGENS_REFERENCIA.barbearia
  const previewItems = items.filter(item => item.nome.trim()).slice(0, 3)
  const categoriaDefault = ({ cafeteria: 'Cafés e bebidas', pizzaria: 'Pizzas', floricultura: 'Flores e presentes' })[nicho] || (agendamento ? 'Serviços' : 'Catálogo')
  const itemPlaceholder = ({ barbearia: 'Ex.: Corte degradê', salao: 'Ex.: Corte e escova', estetica: 'Ex.: Limpeza de pele', clinica: 'Ex.: Consulta clínica', petshop: 'Ex.: Banho e tosa', lanchonete: 'Ex.: Lanche artesanal', cafeteria: 'Ex.: Cappuccino', pizzaria: 'Ex.: Pizza artesanal' })[nicho] || 'Ex.: Item do catálogo'
  const urlBase = useMemo(() => window.location.origin, [])
  const input = 'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-[15px] outline-none transition placeholder:text-gray-400 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10'
  const label = 'mb-2 block text-[13px] font-bold text-gray-700'

  function changeNicho(nextNicho) {
    const referencias = IMAGENS_REFERENCIA[nextNicho] || IMAGENS_REFERENCIA.barbearia
    setNicho(nextNicho)
    setHeroImage(referencias[0].src)
    setItems(current => current.map((item, index) => ({ ...item, imagem: referencias[index % referencias.length].src })))
  }

  function sortearImagens() {
    const referencias = imagensAtivas
    const pick = list => list[Math.floor(Math.random() * list.length)]
    setHeroImage(pick(referencias).src)
    setItems(current => current.map(item => ({ ...item, imagem: pick(referencias).src })))
  }

  function generate(e) {
    e.preventDefault()
    if (!nome.trim() || onlyDigits(whatsapp).length < 10 || !items.some(i => i.nome.trim() && Number(i.preco) >= 0)) return
    const payload = {
      nome: nome.trim(), nicho, whatsapp: onlyDigits(whatsapp), corPrincipal: cor,
      corSecundaria, corTerciaria,
      heroImage,
      slogan: `Bem-vindo à ${nome.trim()}!`,
      endereco: 'Atendimento com hora marcada',
      horarioFuncionamento: agendamento ? 'Seg a Sáb · 09h às 18h' : 'Todos os dias · 08h às 21h',
      horarios: agendamento ? ['09:00','09:40','10:20','11:00','11:40','13:00','13:40','14:20','15:00','15:40','16:20','17:00','17:40','18:20','19:00'] : undefined,
      taxaEntrega: NICHOS[nicho]?.entrega ? 5 : 0,
      tempoEntrega: NICHOS[nicho]?.entrega ? '20–40 min' : undefined,
      chavePix: onlyDigits(whatsapp),
      categorias: [{ nome: categoriaDefault, itens: items.filter(i => i.nome.trim()).map((i, idx) => ({ id:`demo${idx+1}`, nome:i.nome.trim(), preco:Number(String(i.preco).replace(',','.')) || 0, imagem:i.imagem || imagensAtivas[idx % imagensAtivas.length].src, descricao:agendamento ? 'Agende este serviço conosco' : 'Disponível para pedido pelo WhatsApp', duracao:agendamento ? '40 min' : undefined, emoji:agendamento ? undefined : '✨' })) }],
      adicionais: [],
      demo: true,
    }
    const encoded = encodeDemo(payload)
    const next = `${urlBase}/?demo=${encoded}`
    setLink(next)
    setCopied(false)
    window.history.replaceState({}, '', `/gerador?gerado=1`)
    navigator.clipboard?.writeText(next).then(() => setCopied(true)).catch(() => {})
  }

  async function copyLink() {
    if (!link) return
    try { await navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 2200) }
    catch { const el = document.getElementById('generated-link'); el?.select(); document.execCommand('copy'); setCopied(true) }
  }

  function sendDemoInWhatsApp() {
    if (!link) return
    const generated = new URL(link)
    const demoLink = `${window.location.origin}${generated.pathname}${generated.search}`
    const action = agendamento ? 'agendar serviços online' : 'ver o catálogo e fazer pedidos'
    const message = `Oi! Preparei uma demonstração personalizada da vitrine digital da ${nome.trim()}. ✨\n\nSeus clientes podem ${action} e concluir o atendimento pelo WhatsApp. Veja como funciona:\n${demoLink}\n\nSe gostar, posso ajudar a personalizar para o seu negócio!`
    window.open(buildWhatsAppUrl(whatsapp, message), '_blank', 'noopener,noreferrer')
  }

  return <div className="dark-platform min-h-dvh bg-[#f7f7f5]">
    <header className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5 sm:px-8"><a href="/" className="flex items-center gap-2 text-[14px] font-bold text-gray-600 hover:text-black"><ArrowLeft size={17}/> Voltar</a><a href="/" className="font-display text-[16px] font-extrabold">vitrine<span className="text-emerald-600">.</span></a><span className="w-16"/></header>
    <main className="mx-auto max-w-5xl px-5 pb-16 pt-5 sm:px-8 sm:pt-10">
      <div className="mx-auto max-w-2xl text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-gray-950 text-emerald-300"><WandSparkles size={22}/></span><p className="mt-4 text-[11px] font-extrabold uppercase tracking-[.18em] text-emerald-700">Ferramenta interna · sem cadastro</p><h1 className="font-display mt-2 text-[34px] font-extrabold tracking-[-.045em] sm:text-[44px]">Gerador rápido de vitrine</h1><p className="mx-auto mt-3 max-w-lg text-[15px] leading-6 text-gray-500">Personalize a demonstração e gere um link único para enviar ao cliente. Os dados vão codificados no próprio link.</p></div>
      <div className="mx-auto mt-9 grid max-w-5xl items-start gap-5 lg:grid-cols-[1.15fr_.85fr]">
      <form onSubmit={generate} className="w-full rounded-[1.7rem] border border-gray-200 bg-white p-5 shadow-[0_25px_80px_-50px_rgba(0,0,0,.25)] sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="sm:col-span-2"><span className={label}>Nome da empresa</span><input className={input} value={nome} onChange={e=>setNome(e.target.value)} placeholder="Ex.: Studio Bela Forma" required /></label>
          <div className="sm:col-span-2"><span className={label}>Qual é o nicho?</span><div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">{OPTIONS.map(o=><button type="button" onClick={()=>changeNicho(o.id)} key={o.id} className={`rounded-2xl border p-3 text-left transition ${nicho===o.id?'border-gray-950 bg-gray-950 text-white shadow-md':'border-gray-200 hover:border-gray-400'}`}><span className="text-xl">{o.emoji}</span><b className="mt-2 block text-[13px]">{o.name}</b><small className={`mt-0.5 block text-[10px] ${nicho===o.id?'text-white/60':'text-gray-400'}`}>{o.desc}</small></button>)}</div></div>
          <label><span className={label}>WhatsApp da empresa</span><input className={input} value={whatsapp} onChange={e=>setWhatsapp(maskPhone(e.target.value))} placeholder="(34) 99999-9999" inputMode="tel" required /></label>
          <ColorPickerControl label="Cor principal" value={cor} onChange={setCor} />
          <div className="sm:col-span-2 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <ColorPickerControl label="Cor secundária" value={corSecundaria} onChange={setCorSecundaria} />
            <ColorPickerControl label="Cor terciária" value={corTerciaria} onChange={setCorTerciaria} />
          </div>
        </div>
        <div className="mt-7 border-t border-gray-100 pt-6"><div className="flex items-center justify-between"><div><h2 className="font-display text-[16px] font-extrabold">{agendamento?'Serviços':'Itens do catálogo'}</h2><p className="mt-0.5 text-[12px] text-gray-500">Adicione o que o cliente poderá {agendamento?'agendar':'pedir'}.</p></div><span className="rounded-full bg-gray-100 px-3 py-1 text-[11px] font-bold text-gray-500">{items.length} {items.length===1?'item':'itens'}</span></div>
          <div className="mt-4 space-y-3">{items.map((item, i) => <div key={i} className="rounded-2xl border border-gray-100 bg-gray-50/60 p-2.5 sm:p-3">
            <div className="flex min-w-0 gap-2">
              <input className={`${input} min-w-0 flex-1`} value={item.nome} onChange={e=>setItems(old=>old.map((x,j)=>j===i?{...x,nome:e.target.value}:x))} placeholder={itemPlaceholder} aria-label={`Nome do item ${i + 1}`}/>
              <div className="relative w-[104px] shrink-0"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-[12px] font-bold text-gray-400">R$</span><input className={`${input} pl-9`} value={item.preco} onChange={e=>setItems(old=>old.map((x,j)=>j===i?{...x,preco:e.target.value.replace(/[^\d,\.]/g,'')}:x))} placeholder="0,00" inputMode="decimal" aria-label={`Preço do item ${i + 1}`}/></div>
              <button type="button" onClick={()=>setItems(old=>old.length>1?old.filter((_,j)=>j!==i):old)} className="grid h-[50px] w-9 shrink-0 place-items-center rounded-xl text-gray-400 transition hover:bg-red-50 hover:text-red-500" aria-label="Remover item"><Trash2 size={16}/></button>
            </div>
            <div className="mt-3">
              <div className="flex items-baseline justify-between gap-2"><span className="text-[11px] font-bold text-gray-600">{agendamento ? 'Imagem de referência do serviço' : 'Imagem de referência do item'}</span><span className="text-[10px] font-semibold text-gray-400">{imagensAtivas.length} opções · {imagensAtivas.find(ref=>ref.src===(item.imagem||imagensAtivas[0].src))?.nome || imagensAtivas[0].nome}</span></div>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5 min-[420px]:grid-cols-3" role="group" aria-label={`Imagens de referência para ${item.nome || `item ${i + 1}`}`}>{imagensAtivas.map(ref => {
                const active = (item.imagem || imagensAtivas[0].src) === ref.src
                return <button key={ref.id} type="button" title={ref.nome} aria-label={`Usar imagem ${ref.nome}`} aria-pressed={active} onClick={()=>setItems(old=>old.map((x,j)=>j===i?{...x,imagem:ref.src}:x))} className={`overflow-hidden rounded-lg border bg-white text-left transition ${active ? 'border-emerald-500 ring-2 ring-emerald-500/25' : 'border-gray-200 hover:border-gray-400'}`}>
                  <span className="relative block"><img src={ref.src} alt={ref.nome} loading="lazy" className="h-16 w-full object-cover"/>{active && <span className="absolute right-1 top-1 grid h-4 w-4 place-items-center rounded-full bg-emerald-500 text-white shadow"><Check size={10}/></span>}</span>
                  <span className={`line-clamp-2 block px-1.5 py-1 text-[10px] font-bold leading-[1.3] ${active ? 'text-emerald-700' : 'text-gray-600'}`}>{ref.nome}</span>
                </button>
              })}</div>
            </div>
          </div>)}</div>
          <button type="button" onClick={()=>setItems(old=>[...old,{nome:'',preco:'',imagem:imagensAtivas[old.length % imagensAtivas.length].src}])} className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-4 py-2 text-[12px] font-bold hover:bg-gray-200"><Plus size={14}/> Adicionar item</button>
        </div>
        <button type="submit" disabled={!nome.trim()||onlyDigits(whatsapp).length<10||!items.some(i=>i.nome.trim())} className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-gray-950 py-4 text-[15px] font-extrabold text-white shadow-xl shadow-gray-900/15 transition hover:bg-emerald-700 active:scale-[.99] disabled:cursor-not-allowed disabled:opacity-40"><Sparkles size={18}/> Gerar Link de Demonstração <ArrowUpRight size={17}/></button>
      </form>
      <aside className="animate-rise w-full lg:sticky lg:top-24" aria-label="Prévia da vitrine">
        <div className="mb-3 px-1"><p className="text-[11px] font-extrabold uppercase tracking-[.15em] text-gray-400">Prévia da vitrine</p><p className="mt-0.5 text-[12px] text-gray-500">Atualizada conforme você preenche o formulário</p></div>
        <div className="overflow-hidden rounded-[1.7rem] border border-gray-200 bg-white shadow-[0_24px_70px_-35px_rgba(0,0,0,.28)]">
          <div className="relative h-48 overflow-hidden sm:h-56" style={{ backgroundColor: corSecundaria }}><img src={heroImage} alt="Prévia visual da vitrine" className="h-full w-full object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10"/><div className="absolute inset-x-0 bottom-0 p-5 text-white"><span style={{ backgroundColor: cor, color: contrastText(cor) }} className="rounded-full px-2.5 py-1 text-[10px] font-extrabold">{NICHOS[nicho].label}</span><h2 className="font-display mt-2 truncate text-[25px] font-extrabold">{nome.trim() || 'Sua empresa'}</h2><p className="mt-1 text-[12px] text-white/80">{agendamento ? 'Agendamentos enviados pelo WhatsApp' : 'Pedidos enviados pelo WhatsApp'}</p></div></div>
          <div className="p-4 sm:p-5" style={{ backgroundColor: corTerciaria, color: contrastText(corTerciaria) }}><div className="flex items-center justify-between"><h3 className="font-display text-[15px] font-extrabold">{agendamento ? 'Serviços em destaque' : 'Mais pedidos'}</h3><span className="text-[11px] font-semibold text-gray-400">{previewItems.length} {previewItems.length === 1 ? 'opção' : 'opções'}</span></div><div className="mt-3 space-y-2">{previewItems.length ? previewItems.map((item,index)=><div key={`${item.nome}-${index}`} className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5" style={{ backgroundColor: contrastText(corTerciaria) === '#111827' ? 'rgba(0,0,0,.045)' : 'rgba(255,255,255,.12)' }}><span className="min-w-0 truncate text-[12px] font-semibold">{item.nome}</span><span className="shrink-0 rounded-md px-2 py-1 text-[11px] font-extrabold" style={{ backgroundColor: cor, color: contrastText(cor) }}>{item.preco ? BRL(item.preco) : 'Consulte'}</span></div>) : <div className="rounded-xl border border-dashed border-gray-200 px-3 py-4 text-center text-[12px] text-gray-400">Seus serviços e produtos aparecerão aqui</div>}</div><div className="mt-4 flex items-center justify-center gap-2 rounded-xl py-3 text-[12px] font-extrabold shadow-sm" style={{ backgroundColor: cor, color: contrastText(cor) }}><MessageCircle size={16}/>{agendamento ? 'Agendar pelo WhatsApp' : 'Fazer pedido pelo WhatsApp'}</div></div>
        </div>
        <div className="mt-3 flex items-start gap-2 rounded-2xl border border-gray-200 bg-white/80 p-3.5"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-emerald-50 text-emerald-700"><Check size={15}/></span><p className="text-[11px] leading-5 text-gray-500"><b className="text-gray-700">Fluxo de atendimento:</b> o cliente abre o link, escolhe serviços ou produtos e envia os dados pelo WhatsApp.</p></div>
        <div className="mt-5">
          <div className="mb-3 flex items-start justify-between gap-3"><div><h3 className="font-display text-[14px] font-extrabold">Referências de {NICHOS[nicho].label}</h3><p className="mt-1 text-[11px] leading-4 text-gray-500">{imagensAtivas.length} imagens para a capa e para cada item. Toque para escolher.</p></div><button type="button" onClick={sortearImagens} className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-[11px] font-bold text-gray-600 transition hover:border-gray-400 hover:text-gray-950"><Shuffle size={13}/> Sortear</button></div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {imagensAtivas.map(ref => <button key={ref.id} type="button" onClick={() => setHeroImage(ref.src)} aria-pressed={heroImage === ref.src} className={`overflow-hidden rounded-xl border text-left transition hover:-translate-y-0.5 hover:shadow-md ${heroImage === ref.src ? 'border-emerald-500 ring-2 ring-emerald-500/30' : 'border-gray-200'}`}><span className="relative block"><img src={ref.src} alt={ref.nome} loading="lazy" className="h-20 w-full object-cover sm:h-24"/>{heroImage === ref.src && <span className="absolute right-1.5 top-1.5 grid h-5 w-5 place-items-center rounded-full bg-emerald-500 text-white shadow"><Check size={12}/></span>}</span><span className={`block truncate px-2 py-2 text-[10px] font-bold ${heroImage === ref.src ? 'text-emerald-700' : 'text-gray-600'}`}>{ref.nome}</span></button>)}
          </div>
        </div>
      </aside>
      </div>
      {link && <section className="animate-rise mx-auto mt-5 max-w-5xl rounded-[1.5rem] border border-emerald-200 bg-emerald-50 p-5 sm:p-6"><div className="flex items-start gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-600 text-white"><Check size={19}/></span><div className="min-w-0 flex-1"><h2 className="font-display text-[16px] font-extrabold">Sua demonstração está pronta!</h2><p className="mt-1 text-[13px] leading-5 text-emerald-900/70">Link gerado sem banco de dados. Compartilhe com o cliente pelo WhatsApp.</p></div></div><div className="mt-4 flex gap-2"><input id="generated-link" readOnly value={link} className="min-w-0 flex-1 rounded-xl border border-emerald-200 bg-white px-3 py-3 text-[12px] font-medium text-gray-600 outline-none"/><button type="button" onClick={copyLink} className="flex shrink-0 items-center gap-2 rounded-xl bg-emerald-700 px-4 text-[13px] font-bold text-white active:scale-95">{copied?<Check size={16}/>:<Copy size={16}/>}<span className="hidden sm:inline">{copied?'Copiado!':'Copiar'}</span></button></div><a href={link} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-bold text-emerald-800 hover:underline"><Link2 size={15}/> Abrir demonstração <ArrowUpRight size={14}/></a><button type="button" onClick={sendDemoInWhatsApp} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25d366] px-4 py-3.5 text-[14px] font-extrabold text-white shadow-md shadow-emerald-600/15 transition hover:bg-[#20bd5a] active:scale-[.99]"><MessageCircle size={18}/> Enviar Demonstração no WhatsApp</button><p className="mt-3 text-[11px] text-emerald-900/55">Inclui {items.filter(i=>i.nome.trim()).length} itens · {NICHOS[nicho].label} · Preços: {items.filter(i=>i.nome.trim()).map(i=>BRL(i.preco)).join(', ')}</p></section>}
      <p className="mx-auto mt-6 max-w-lg text-center text-[11px] leading-5 text-gray-400">O conteúdo da demonstração fica inteiramente na URL codificada em Base64. Não armazena informações em servidor externo.</p>
    </main>
  </div>
}
