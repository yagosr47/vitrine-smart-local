import Home from './components/Home'
import Generator from './components/Generator'
import Painel from './components/Painel'
import Vitrine from './components/Vitrine'
import { EMPRESAS } from './data/empresas'
import { decodeDemo } from './utils/helpers'

function slugify(value) {
  return String(value || 'demo').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'demo'
}

export default function App() {
  const params = new URLSearchParams(window.location.search)
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (path === '/gerador') return <Generator />
  if (path === '/painel') {
    const enterprise = EMPRESAS.find(e => e.slug === params.get('empresa')) || null
    return <Painel empresaAtual={enterprise} />
  }

  const demoEncoded = params.get('demo')
  if (demoEncoded) {
    const demo = decodeDemo(demoEncoded)
    if (demo?.nome && Array.isArray(demo.categorias)) {
      const company = {
        ...demo,
        slug: `demo-${slugify(demo.nome)}`,
        corSecundaria: demo.corSecundaria || demo.corPrincipal || '#111827',
        horarios: demo.horarios || ['09:00','09:40','10:20','11:00','11:40','13:00','13:40','14:20','15:00','15:40','16:20','17:00','17:40','18:20','19:00'],
        horarioFuncionamento: demo.horarioFuncionamento || 'Atendimento mediante agendamento',
        endereco: demo.endereco || 'Consulte o endereço pelo WhatsApp',
      }
      return <Vitrine key={company.slug} empresa={company} />
    }
  }

  const company = params.get('empresa') ? EMPRESAS.find(e => e.slug === params.get('empresa')) : null
  if (company) return <Vitrine key={company.slug} empresa={company} />
  return <Home />
}
