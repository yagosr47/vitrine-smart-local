import { useMemo, useState } from 'react'
import { ArrowLeft, CalendarDays, Check, Clock3, Eye, EyeOff, LockKeyhole, LogOut, Package, Power, RefreshCw, TrendingUp, Users } from 'lucide-react'
import { EMPRESAS, NICHOS } from '../data/empresas'
import { BRL, loadDisabled, loadRegistros, saveDisabled, todayISO } from '../utils/helpers'

export default function Painel({ empresaAtual }) {
  const [pin, setPin] = useState('')
  const [authed, setAuthed] = useState(false)
  const [showPin, setShowPin] = useState(false)
  const [err, setErr] = useState(false)
  const [empresaSlug, setEmpresaSlug] = useState(empresaAtual?.slug || EMPRESAS[0].slug)
  const [registros, setRegistros] = useState(loadRegistros())
  const [disabled, setDisabled] = useState(loadDisabled())
  const [tab, setTab] = useState('hoje')
  const empresa = EMPRESAS.find(e=>e.slug===empresaSlug) || EMPRESAS[0]
  const allItems = empresa.categorias.flatMap(c=>c.itens.map(i=>({...i,categoria:c.nome})))
  const disabledCompany = disabled[empresa.slug] || {items:[],horarios:[]}
  const dItems = new Set(disabledCompany.items||[])
  const dSlots = new Set(disabledCompany.horarios||[])
  const today = todayISO()
  const regsCompany = registros.filter(r=>r.empresaSlug===empresa.slug)
  const todayRegs = regsCompany.filter(r=>r.tipo==='agendamento'?r.data===today:(r.dia||(r.criadoEm||'').slice(0,10))===today)
  const bookings = todayRegs.filter(r=>r.tipo==='agendamento')
  const orders = todayRegs.filter(r=>r.tipo==='pedido')
  const faturamento = todayRegs.reduce((s,r)=>s+Number(r.total||0),0)
  const historico = tab==='hoje' ? todayRegs : regsCompany
  const slots = empresa.horarios || []

  function login(e) { e.preventDefault(); if(pin==='1234'){setAuthed(true);setErr(false)} else setErr(true) }
  function refresh(){setRegistros(loadRegistros());setDisabled(loadDisabled())}
  function toggleItem(id){
    const current=loadDisabled(); const group=current[empresa.slug]||{items:[],horarios:[]};
    const set=new Set(group.items||[]); set.has(id)?set.delete(id):set.add(id)
    const next={...current,[empresa.slug]:{...group,items:[...set]}}; saveDisabled(next);setDisabled(next)
  }
  function toggleSlot(h){
    const current=loadDisabled(); const group=current[empresa.slug]||{items:[],horarios:[]};
    const set=new Set(group.horarios||[]); set.has(h)?set.delete(h):set.add(h)
    const next={...current,[empresa.slug]:{...group,horarios:[...set]}};saveDisabled(next);setDisabled(next)
  }

  if(!authed) return <main className="dark-platform grid min-h-dvh place-items-center bg-[#f7f7f5] px-5"><div className="w-full max-w-sm"><a href="/" className="mb-8 inline-flex items-center gap-2 text-[13px] font-bold text-gray-500 hover:text-black"><ArrowLeft size={16}/> Voltar à vitrine</a><div className="rounded-[1.7rem] border border-gray-200 bg-white p-6 shadow-xl sm:p-8"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-gray-950 text-white"><LockKeyhole size={21}/></span><p className="mt-5 text-[11px] font-extrabold uppercase tracking-[.16em] text-emerald-700">Área administrativa</p><h1 className="font-display mt-1 text-[26px] font-extrabold">Painel do lojista</h1><p className="mt-2 text-[13px] leading-5 text-gray-500">Digite seu PIN de acesso para acompanhar pedidos e gerenciar sua vitrine.</p><form onSubmit={login} className="mt-6"><label className="mb-2 block text-[13px] font-bold">PIN de acesso</label><div className="relative"><input autoFocus type={showPin?'text':'password'} inputMode="numeric" maxLength={4} value={pin} onChange={e=>setPin(e.target.value.replace(/\D/g,'').slice(0,4))} placeholder="••••" className={`w-full rounded-xl border bg-white px-4 py-3.5 pr-12 text-center text-[21px] font-extrabold tracking-[.45em] outline-none focus:ring-2 ${err?'border-red-400 focus:ring-red-100':'border-gray-200 focus:border-gray-900 focus:ring-gray-900/10'}`}/><button type="button" onClick={()=>setShowPin(!showPin)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">{showPin?<EyeOff size={18}/>:<Eye size={18}/>}</button></div>{err&&<p className="mt-2 text-[12px] font-semibold text-red-500">PIN incorreto. Tente novamente.</p>}<button type="submit" className="mt-4 w-full rounded-xl bg-gray-950 py-3.5 text-[14px] font-bold text-white transition hover:bg-emerald-700">Entrar no painel</button></form><p className="mt-4 text-center text-[11px] text-gray-400">PIN de demonstração: <b>1234</b></p></div></div></main>

  return <div className="dark-platform min-h-dvh bg-[#f7f7f5] pb-14">
    <header className="sticky top-0 z-20 border-b border-gray-200/80 bg-white/90 backdrop-blur-xl"><div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8"><div className="flex items-center gap-3"><a href="/" className="grid h-9 w-9 place-items-center rounded-xl bg-gray-100 hover:bg-gray-200"><ArrowLeft size={17}/></a><span><span className="font-display block text-[16px] font-extrabold">Painel do lojista</span><small className="text-[11px] text-gray-400">Gestão simples para seu negócio</small></span></div><div className="flex gap-2"><button onClick={refresh} className="grid h-9 w-9 place-items-center rounded-xl bg-gray-100 text-gray-600 hover:bg-gray-200" title="Atualizar"><RefreshCw size={16}/></button><button onClick={()=>setAuthed(false)} className="grid h-9 w-9 place-items-center rounded-xl bg-gray-100 text-gray-600 hover:bg-gray-200" title="Sair"><LogOut size={16}/></button></div></div></header>
    <main className="mx-auto max-w-6xl px-5 pt-6 sm:px-8 sm:pt-9">
      <section className="relative isolate overflow-hidden rounded-[1.75rem] bg-gray-950 p-5 text-white shadow-xl shadow-gray-900/10 sm:p-7">
        {empresa.heroImage && <img src={empresa.heroImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/85 to-gray-950/35" />
        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="text-[11px] font-extrabold uppercase tracking-[.16em] text-emerald-300">Painel de controle · {NICHOS[empresa.nicho]?.label || 'Negócio local'}</p><h1 className="font-display mt-2 text-[30px] font-extrabold tracking-tight sm:text-[36px]">Olá! 👋</h1><p className="mt-1 text-[13px] text-white/70">Acompanhe a operação da <b className="text-white">{empresa.nome}</b> em um só lugar.</p></div>
          <div className="flex flex-col gap-1.5 sm:min-w-[230px]"><label className="text-[11px] font-bold text-white/70">Vitrine em gerenciamento</label><select value={empresaSlug} onChange={e=>setEmpresaSlug(e.target.value)} className="w-full rounded-xl border border-white/20 bg-white/95 px-3 py-2.5 text-[13px] font-bold text-gray-900 outline-none focus:ring-2 focus:ring-white/50">{EMPRESAS.map(e=><option key={e.slug} value={e.slug}>{e.nome}</option>)}</select></div>
        </div>
      </section>
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">{[{title:'Faturamento estimado',value:BRL(faturamento),icon:TrendingUp,note:'Hoje'},{title:'Agendamentos',value:bookings.length,icon:CalendarDays,note:'Para hoje'},{title:'Pedidos recebidos',value:orders.length,icon:Package,note:'Hoje'},{title:'Clientes atendidos',value:todayRegs.length,icon:Users,note:'Registros de hoje'}].map((x,i)=><div key={i} className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5"><div className="flex items-center justify-between"><span className="text-[11px] font-semibold leading-4 text-gray-500 sm:text-[12px]">{x.title}</span><span className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><x.icon size={16}/></span></div><p className="font-display mt-3 text-[24px] font-extrabold sm:text-[28px]">{x.value}</p><p className="mt-0.5 text-[11px] text-gray-400">{x.note}</p></div>)}</div>
      <div className="mt-7 grid items-start gap-5 lg:grid-cols-[1.1fr_.9fr]">
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white"><div className="flex items-center justify-between border-b border-gray-100 px-4 py-4 sm:px-5"><div><h2 className="font-display text-[16px] font-extrabold">Atividade</h2><p className="mt-0.5 text-[11px] text-gray-400">Pedidos e agendamentos registrados</p></div><div className="flex rounded-xl bg-gray-100 p-1"><button onClick={()=>setTab('hoje')} className={`rounded-lg px-3 py-1.5 text-[11px] font-bold ${tab==='hoje'?'bg-white shadow-sm':''}`}>Hoje</button><button onClick={()=>setTab('todos')} className={`rounded-lg px-3 py-1.5 text-[11px] font-bold ${tab==='todos'?'bg-white shadow-sm':''}`}>Histórico</button></div></div>
          {historico.length===0?<div className="px-6 py-12 text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-gray-50 text-gray-300"><Package size={21}/></span><p className="mt-3 text-[14px] font-bold text-gray-700">Ainda não há registros</p><p className="mt-1 text-[12px] text-gray-400">Quando um cliente fizer um pedido, ele aparecerá aqui.</p></div>:<div className="divide-y divide-gray-100">{historico.map(r=><article key={r.id} className="flex gap-3 px-4 py-4 sm:px-5"><span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${r.tipo==='pedido'?'bg-amber-50 text-amber-700':'bg-blue-50 text-blue-700'}`}>{r.tipo==='pedido'?<Package size={17}/>:<CalendarDays size={17}/>}</span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center justify-between gap-1"><p className="truncate text-[13px] font-bold">{r.nome||'Cliente'} <span className="font-medium text-gray-400">· {r.tipo==='pedido'?'Pedido':'Agendamento'}</span></p><b className="text-[13px]">{BRL(r.total)}</b></div><p className="mt-1 text-[11px] leading-5 text-gray-500">{r.tipo==='agendamento'?`${r.data===today?'Hoje':r.data} às ${r.horario} · ${(r.servicos||[]).join(', ')}`:`${(r.itens||[]).join(', ')} · ${r.entrega==='entrega'?'Entrega':'Retirada'}`}</p><p className="mt-0.5 text-[10px] text-gray-400">{r.telefone||''} · {r.criadoEm?new Date(r.criadoEm).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}):''}</p></div></article>)}</div>}
        </section>
        <div className="space-y-5">
          <section className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5"><div className="flex items-center justify-between"><div><h2 className="font-display text-[16px] font-extrabold">Disponibilidade</h2><p className="mt-0.5 text-[11px] text-gray-400">Ative ou pause os horários de atendimento</p></div><Clock3 size={18} className="text-gray-400"/></div>{slots.length? <div className="mt-4 grid grid-cols-4 gap-2">{slots.map(h=>{const off=dSlots.has(h);return <button key={h} onClick={()=>toggleSlot(h)} className={`rounded-lg py-2 text-[12px] font-bold transition ${off?'bg-gray-100 text-gray-300 line-through':'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'}`}>{h}</button>})}</div>:<p className="mt-4 rounded-xl bg-gray-50 p-3 text-[12px] text-gray-500">Esta vitrine não utiliza horários de agendamento.</p>}<p className="mt-3 text-[10px] text-gray-400">Toque em um horário para ativar/desativar. Reservas existentes ficam bloqueadas automaticamente.</p></section>
          <section className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5"><div className="flex items-center justify-between"><div><h2 className="font-display text-[16px] font-extrabold">Itens da vitrine</h2><p className="mt-0.5 text-[11px] text-gray-400">Pause itens indisponíveis para novos clientes</p></div><Power size={18} className="text-gray-400"/></div><div className="mt-3 divide-y divide-gray-100">{allItems.map(i=>{const off=dItems.has(i.id);return <div key={i.id} className="flex items-center gap-3 py-3"><span className={`h-2 w-2 shrink-0 rounded-full ${off?'bg-gray-300':'bg-emerald-500'}`}/><span className="min-w-0 flex-1"><b className={`block truncate text-[12.5px] ${off?'text-gray-400 line-through':''}`}>{i.nome}</b><small className="text-[10px] text-gray-400">{i.categoria} · {BRL(i.preco)}</small></span><button onClick={()=>toggleItem(i.id)} className={`rounded-full px-3 py-1.5 text-[10px] font-extrabold transition ${off?'bg-gray-100 text-gray-500':'bg-emerald-50 text-emerald-700'}`}>{off?'Pausado':'Ativo'}</button></div>})}</div></section>
        </div>
      </div>
      <p className="mt-7 text-center text-[11px] text-gray-400">Os dados deste painel são salvos neste navegador (localStorage).</p>
    </main>
  </div>
}
