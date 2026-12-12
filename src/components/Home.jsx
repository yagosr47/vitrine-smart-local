import { useState } from 'react'
import { ArrowUpRight, CalendarDays, Check, Menu, MessageCircle, Package, X, Zap } from 'lucide-react'
import { EMPRESAS, NICHOS } from '../data/empresas'
import { buildWhatsAppUrl } from '../utils/helpers'

const accents = { 'brooklyn-barber': '#d4a017', 'dani-lanches': '#dc2626', 'mundo-vet': '#2563eb' }

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [demoFilter, setDemoFilter] = useState('todos')
  const empresasVisiveis = EMPRESAS.filter(e => demoFilter === 'todos' || NICHOS[e.nicho]?.tipo === demoFilter)
  return (
    <div className="dark-platform min-h-dvh overflow-hidden bg-[#f7f7f5] text-gray-950">
      <header className="sticky top-0 z-30 border-b border-gray-200/70 bg-[#f7f7f5]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a href="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gray-950 text-white"><Zap size={18} fill="white" /></span>
          <span className="font-display text-[17px] font-extrabold tracking-tight">vitrine<span className="text-emerald-600">.</span></span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-semibold text-gray-600 sm:flex">
          <a href="#demonstracoes" className="transition hover:text-black">Demonstrações</a>
          <a href="#como-funciona" className="transition hover:text-black">Como funciona</a>
          <a href="/gerador" className="rounded-full bg-gray-950 px-5 py-2.5 text-white transition hover:bg-emerald-700">Criar demonstração <ArrowUpRight size={15} className="ml-1 inline" /></a>
        </nav>
        <button onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-sm sm:hidden" aria-label="Abrir menu" aria-expanded={menuOpen} aria-controls="mobile-nav">{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </header>
      {menuOpen && <div id="mobile-nav" className="fixed inset-x-4 top-[68px] z-40 rounded-2xl border border-gray-100 bg-white p-3 shadow-xl sm:hidden"><a onClick={() => setMenuOpen(false)} className="block rounded-xl p-3 font-semibold" href="#demonstracoes">Demonstrações</a><a onClick={() => setMenuOpen(false)} className="block rounded-xl p-3 font-semibold" href="#como-funciona">Como funciona</a><a className="mt-1 block rounded-xl bg-gray-950 p-3 text-center font-bold text-white" href="/gerador">Criar demonstração ↗</a></div>}

      <main>
        <section className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.08fr_.92fr] lg:gap-16">
          <div className="animate-rise relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-[12px] font-bold text-emerald-800"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> Vitrine digital, venda no WhatsApp</div>
            <h1 className="font-display max-w-xl text-[42px] font-extrabold leading-[1.08] tracking-[-.055em] sm:text-6xl lg:text-[68px]">Sua vitrine digital, <span className="text-emerald-600">do seu jeito.</span></h1>
            <p className="mt-5 max-w-lg text-[16px] leading-7 text-gray-600 sm:text-[18px]">Apresente serviços, horários ou produtos em uma página adaptada ao celular. O cliente envia o agendamento ou pedido pelo WhatsApp, sem instalar outro aplicativo.</p>
            <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
              <a href="#demonstracoes" className="inline-flex items-center justify-center gap-2 rounded-full bg-gray-950 px-6 py-3.5 text-[14px] font-bold text-white shadow-xl shadow-gray-900/15 transition hover:-translate-y-0.5 hover:bg-emerald-700">Explorar demonstrações <ArrowUpRight size={17} /></a>
              <a href="/gerador" className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3.5 text-[14px] font-bold transition hover:border-gray-400">Gerador rápido <Zap size={16} /></a>
            </div>
            <div className="mt-8 flex items-center gap-3 text-[13px] font-medium text-gray-500"><div className="flex -space-x-2"><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#f7f7f5] bg-amber-100 text-sm">✂️</span><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#f7f7f5] bg-red-100 text-sm">🍔</span><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#f7f7f5] bg-blue-100 text-sm">🐾</span></div><span>Modelos para 8 segmentos de negócio</span></div>
          </div>

          <div className="relative mx-auto w-full max-w-[490px] animate-rise lg:ml-auto" style={{ animationDelay: '100ms' }}>
            <div className="absolute -right-10 -top-8 h-48 w-48 rounded-full bg-emerald-200/50 blur-3xl" />
            <div className="absolute -bottom-12 -left-10 h-52 w-52 rounded-full bg-amber-100 blur-3xl" />
            <div className="relative rounded-[2rem] border border-white/70 bg-white/75 p-3 shadow-[0_30px_100px_-35px_rgba(10,45,30,.28)] backdrop-blur-xl sm:p-4">
              <div className="overflow-hidden rounded-[1.5rem] bg-[#111214] text-white">
                <div className="flex items-center justify-between px-5 py-4"><div className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-xl bg-amber-400 text-sm font-black text-black">B</span><span><b className="block text-[13px]">Brooklyn Barber</b><small className="text-[10px] text-white/55">Sua próxima visita começa aqui</small></span></div><span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-[10px] font-bold text-emerald-300">AGENDE ONLINE</span></div>
                <div className="relative mx-4 h-36 overflow-hidden rounded-2xl"><img src="/images/brooklyn-barber.jpg" alt="Barbeiro profissional finalizando um corte degradê" className="h-full w-full object-cover object-center" fetchPriority="high"/><div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/20 to-transparent"/><div className="absolute inset-y-0 left-0 flex flex-col justify-center p-4"><span className="text-[10px] font-bold uppercase tracking-[.19em] text-amber-300">CORTES E BARBA</span><p className="mt-1 font-display text-[21px] font-extrabold">Seu estilo. Sua hora.</p><p className="mt-1 text-[11px] text-white/80">Corte na régua, estilo no detalhe.</p></div></div>
                <div className="px-4 pb-4 pt-4"><div className="mb-2 flex items-center justify-between"><b className="text-[13px]">Escolha seu horário</b><span className="text-[10px] text-white/45">Horários de exemplo</span></div><div className="grid grid-cols-4 gap-2">{['09:00','10:20','13:40','15:00','16:20','17:00','18:20','19:00'].map((h,i)=><span key={h} className={`rounded-lg py-2 text-center text-[10px] font-bold ${i===5?'bg-amber-400 text-black':'bg-white/8 text-white/75'}`}>{h}</span>)}</div><div className="mt-4 flex items-center justify-between rounded-xl bg-[#25d366] px-4 py-3 text-[12px] font-bold"><span className="flex items-center gap-2">Confirmar pelo WhatsApp</span><ArrowUpRight size={15} /></div></div>
              </div>
            </div>
            <div className="animate-pop absolute -left-6 top-20 hidden items-center gap-2 rounded-2xl border border-white bg-white px-3 py-2.5 shadow-xl sm:flex"><span className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-100 text-emerald-700"><MessageCircle size={16} /></span><span><b className="block text-[11px]">Agendamento online</b><small className="text-[10px] text-gray-500">Selecione serviço e horário</small></span></div>
            <div className="animate-pop absolute -right-3 bottom-10 hidden items-center gap-2 rounded-2xl border border-white bg-white px-3 py-2.5 shadow-xl sm:flex"><span className="grid h-8 w-8 place-items-center rounded-xl bg-amber-100 text-amber-700"><Check size={16} /></span><span><b className="block text-[11px]">Confirmação no WhatsApp</b><small className="text-[10px] text-gray-500">O WhatsApp abre com o resumo</small></span></div>
          </div>
        </section>

        <section id="como-funciona" className="border-y border-gray-200/70 bg-white/70">
          <div className="mx-auto grid max-w-7xl gap-5 px-5 py-7 sm:grid-cols-3 sm:px-8 sm:py-8">
            {[{icon: CalendarDays, title:'Agendamento online', desc:'O cliente escolhe serviço, data e horário disponível.'},{icon: Package, title:'Catálogo digital', desc:'Itens, preços, adicionais, entrega e pagamento.'},{icon: MessageCircle, title:'Confirmação pelo WhatsApp', desc:'O pedido ou agendamento é enviado com um resumo.'}].map((x,i)=><div key={i} className="flex items-center gap-4 sm:justify-center"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-emerald-50 text-emerald-700"><x.icon size={21}/></span><span><b className="block text-[14px]">{x.title}</b><small className="mt-0.5 block text-[12px] leading-5 text-gray-500">{x.desc}</small></span></div>)}
          </div>
        </section>

        <section id="demonstracoes" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end"><div><span className="text-[12px] font-extrabold uppercase tracking-[.17em] text-emerald-700">Veja na prática</span><h2 className="font-display mt-2 text-[32px] font-extrabold tracking-[-.04em] sm:text-[42px]">Feito para o seu tipo de negócio.</h2><p className="mt-2 text-[15px] text-gray-500">Explore as vitrines prontas para usar e personalizar.</p></div><a href="/gerador" className="inline-flex items-center gap-2 text-[14px] font-bold text-emerald-700 hover:text-emerald-900">Criar uma demonstração <ArrowUpRight size={16}/></a></div>
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar demonstrações">
              {[{id:'todos', label:'Todos os modelos'}, {id:'agendamento', label:'Agendamento'}, {id:'cardapio', label:'Catálogo e pedidos'}].map(filter => <button key={filter.id} type="button" onClick={() => setDemoFilter(filter.id)} aria-pressed={demoFilter === filter.id} className={`rounded-full px-4 py-2 text-[12px] font-bold transition ${demoFilter === filter.id ? 'bg-gray-950 text-white shadow-sm' : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-gray-950'}`}>{filter.label}</button>)}
            </div>
            <p className="text-[12px] font-medium text-gray-400">{empresasVisiveis.length} {empresasVisiveis.length === 1 ? 'modelo disponível' : 'modelos disponíveis'}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {empresasVisiveis.map(e=>{
              const itemCount=e.categorias.reduce((n,c)=>n+c.itens.length,0)
              const demoUrl = `${window.location.origin}/?empresa=${encodeURIComponent(e.slug)}`
              const businessType = NICHOS[e.nicho].tipo === 'agendamento' ? 'agendar serviços online' : 'consultar o cardápio e fazer pedidos'
              const shareMessage = `Oi! Preparei uma demonstração da vitrine digital da ${e.nome}. ✨\n\nSeus clientes podem ${businessType} e concluir o atendimento pelo WhatsApp. Veja como funciona:\n${demoUrl}\n\nQuer uma versão personalizada para o seu negócio?`
              return <article key={e.slug} className="group relative overflow-hidden rounded-[1.7rem] border border-gray-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-[0_24px_50px_-25px_rgba(0,0,0,.25)] sm:p-6">
                <div className="absolute -right-10 -top-12 h-36 w-36 rounded-full opacity-[.11] blur-2xl transition group-hover:opacity-25" style={{background:accents[e.slug] || '#10b981'}}/>
                <div className="relative -mx-5 -mt-5 mb-5 h-44 overflow-hidden sm:-mx-6 sm:-mt-6">
                  <img src={e.heroImage} alt={`Exemplo profissional para ${e.nome}`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-black/10" />
                  <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-md">{NICHOS[e.nicho].tipo === 'agendamento' ? <><CalendarDays size={12}/> Agendamentos</> : <><Package size={12}/> Catálogo digital</>}</span>
                </div>
                <h3 className="font-display relative text-[21px] font-extrabold">{e.nome}</h3><p className="relative mt-1 text-[13px] text-gray-500">{e.slogan}</p>
                <div className="relative mt-5 border-t border-gray-100 pt-4"><span className="text-[12px] font-medium text-gray-500">{itemCount} opções · {e.horarioFuncionamento.split('·')[0]}</span><div className="mt-3 grid gap-2 min-[420px]:grid-cols-[1fr_auto]"><a href={demoUrl} className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gray-200 px-3 py-2.5 text-[12px] font-bold text-gray-700 transition hover:bg-gray-50">Abrir demonstração <ArrowUpRight size={14}/></a><a href={buildWhatsAppUrl(e.whatsapp, shareMessage)} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25d366] px-3 py-2.5 text-[12px] font-extrabold text-white transition hover:bg-[#20bd5a]"><MessageCircle size={15}/> Enviar demonstração</a></div></div>
              </article>
            })}
          </div>
        </section>
        <section className="mx-5 mb-14 overflow-hidden rounded-[2rem] bg-gray-950 px-6 py-10 text-white sm:mx-8 sm:px-12 sm:py-14 lg:mx-auto lg:max-w-7xl"><div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"><div><span className="text-[11px] font-bold uppercase tracking-[.18em] text-emerald-400">Comece agora</span><h2 className="font-display mt-2 max-w-xl text-[27px] font-extrabold leading-tight sm:text-[36px]">Apresente seu negócio com uma vitrine digital.</h2><p className="mt-2 text-[14px] text-white/65">Crie uma demonstração com seus serviços, produtos e identidade visual para compartilhar pelo WhatsApp.</p></div><a href="/gerador" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-emerald-400 px-6 py-3.5 text-[14px] font-extrabold text-gray-950 transition hover:bg-emerald-300">Abrir gerador rápido <ArrowUpRight size={17}/></a></div></section>
      </main>
      <footer className="border-t border-gray-200/70 px-5 py-6 text-center text-[12px] text-gray-400">© {new Date().getFullYear()} Vitrine Smart Local · Feito para o comércio local.</footer>
    </div>
  )
}
