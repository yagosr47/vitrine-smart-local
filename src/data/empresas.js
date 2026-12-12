// ─────────────────────────────────────────────────────────────
//  VITRINE SMART LOCAL — Cadastro de empresas demonstrativas
//  Para adicionar uma nova empresa, basta duplicar um bloco
//  e trocar o `slug`. O link fica:  /?empresa=seu-slug
// ─────────────────────────────────────────────────────────────

export const NICHOS = {
  barbearia:   { label: 'Barbearia',   tipo: 'agendamento', icon: 'Scissors' },
  estetica:    { label: 'Estética',    tipo: 'agendamento', icon: 'Sparkles' },
  petshop:     { label: 'Pet Shop',    tipo: 'agendamento', icon: 'PawPrint' },
  lanchonete:  { label: 'Lanchonete',  tipo: 'cardapio',    icon: 'UtensilsCrossed', entrega: true },
  cafeteria:   { label: 'Cafeteria',   tipo: 'cardapio',    icon: 'Coffee', entrega: true },
  pizzaria:    { label: 'Pizzaria',    tipo: 'cardapio',    icon: 'Pizza', entrega: true },
  salao:       { label: 'Salão de beleza', tipo: 'agendamento', icon: 'Scissors' },
  clinica:     { label: 'Clínica',     tipo: 'agendamento', icon: 'Stethoscope' },
  loja:        { label: 'Loja',        tipo: 'cardapio',    icon: 'Store' },
}

export const EMPRESAS = [
  {
    slug: 'brooklyn-barber',
    nome: 'Brooklyn Barber',
    nicho: 'barbearia',
    whatsapp: '5511999998888',
    corPrincipal: '#d4a017',
    corSecundaria: '#0f0f12',
    corTerciaria: '#f4f1e8',
    heroImage: '/images/brooklyn-barber.jpg',
    slogan: 'Corte na régua, estilo no detalhe.',
    endereco: 'Rua das Navalhas, 123 — Centro, São Paulo/SP',
    horarioFuncionamento: 'Seg a Sáb · 09h às 20h',
    horarios: ['09:00','09:40','10:20','11:00','11:40','13:00','13:40','14:20','15:00','15:40','16:20','17:00','17:40','18:20','19:00','19:40'],
    categorias: [
      {
        nome: 'Cortes',
        itens: [
          { id: 'bb1', nome: 'Corte Degradê (Fade)', preco: 45, descricao: 'Degradê navalhado + finalização', duracao: '40 min', imagem: '/images/corte-degrade.jpg' },
          { id: 'bb2', nome: 'Corte Social', preco: 40, descricao: 'Tesoura e máquina com acabamento alinhado', duracao: '40 min', imagem: '/images/barber-ambiente.jpg' },
          { id: 'bb3', nome: 'Corte + Pigmentação', preco: 65, descricao: 'Corte completo com pigmentação', duracao: '60 min', imagem: '/images/barber-sobrancelha.jpg' },
          { id: 'bb4', nome: 'Corte Kids (até 10 anos)', preco: 35, descricao: 'Paciência e estilo para os pequenos', duracao: '40 min' },
        ]
      },
      {
        nome: 'Barba & Acabamento',
        itens: [
          { id: 'bb5', nome: 'Barba Terapia', preco: 50, descricao: 'Toalha quente, navalha e óleo finalizador', duracao: '40 min', imagem: '/images/barba-terapia.jpg' },
          { id: 'bb6', nome: 'Barba + Sobrancelha', preco: 60, descricao: 'Combo completo de alinhamento', duracao: '50 min', imagem: '/images/barber-sobrancelha.jpg' },
          { id: 'bb7', nome: 'Acabamento / Pezinho', preco: 20, descricao: 'Só o retoque do contorno', duracao: '20 min' },
          { id: 'bb8', nome: 'Corte + Barba (Combo)', preco: 85, descricao: 'O combo mais pedido da casa', duracao: '70 min', imagem: '/images/barber-combo.jpg' },
        ]
      },
    ],
  },
  {
    slug: 'dani-lanches',
    nome: 'Dani Lanches',
    nicho: 'lanchonete',
    whatsapp: '5511998887777',
    corPrincipal: '#dc2626',
    corSecundaria: '#facc15',
    corTerciaria: '#fff7ed',
    heroImage: '/images/dani-lanches.jpg',
    slogan: 'Hambúrgueres, combos e acompanhamentos.',
    endereco: 'Av. Central, 456 — Jardim das Flores',
    horarioFuncionamento: 'Ter a Dom · 18h às 23h',
    taxaEntrega: 5,
    tempoEntrega: '30–50 min',
    chavePix: 'dani@lanches.com.br',
    categorias: [
      {
        nome: 'Hambúrgueres',
        itens: [
          { id: 'dl1', nome: 'X-Burguer Clássico', preco: 22, descricao: 'Blend 180g, queijo prato, alface, tomate e molho da casa', emoji: '🍔', imagem: '/images/dani-lanches.jpg' },
          { id: 'dl2', nome: 'X-Bacon Duplo', preco: 32, descricao: 'Dois blends, bacon crocante, cheddar e cebola caramelizada', emoji: '🥓' },
          { id: 'dl3', nome: 'Smash da Dani', preco: 28, descricao: 'Smash 90g duplo, queijo americano e picles', emoji: '🔥' },
          { id: 'dl4', nome: 'Chicken Crispy', preco: 26, descricao: 'Frango crocante, coleslaw e maionese de ervas', emoji: '🍗' },
        ]
      },
      {
        nome: 'Sanduíches Artesanais',
        itens: [
          { id: 'dl11', nome: 'Sanduíche Artesanal da Casa', preco: 29, descricao: 'Ciabatta tostada, frango grelhado, queijo derretido e molho especial', emoji: '🥪', imagem: '/images/sanduiche-artesanal.jpg' },
        ]
      },
      {
        nome: 'Combos & Acompanhamentos',
        itens: [
          { id: 'dl5', nome: 'Combo Casal', preco: 59, descricao: '2 lanches + 2 batatas + 2 refrigerantes 600ml', emoji: '👩‍❤️‍👨' },
          { id: 'dl6', nome: 'Batata Rústica c/ Cheddar', preco: 18, descricao: 'Batata rústica, cheddar cremoso e bacon', emoji: '🍟', imagem: '/images/batata-rustica.jpg' },
          { id: 'dl7', nome: 'Onion Rings (8 un)', preco: 16, descricao: 'Anéis de cebola empanados e crocantes', emoji: '🧅', imagem: '/images/lanche-onion-rings.jpg' },
          { id: 'dl8', nome: 'Milkshake 400ml', preco: 20, descricao: 'Chocolate, morango ou ovomaltine', emoji: '🥤', imagem: '/images/lanche-milkshake.jpg' },
        ]
      },
      {
        nome: 'Bebidas',
        itens: [
          { id: 'dl9', nome: 'Refrigerante Lata 350ml', preco: 7, descricao: 'Coca, Guaraná ou Fanta', emoji: '🥤' },
          { id: 'dl10', nome: 'Suco Natural 500ml', preco: 12, descricao: 'Laranja, maracujá ou limonada', emoji: '🧃' },
        ]
      },
    ],
    adicionais: [
      { id: 'ad1', nome: 'Bacon extra', preco: 6 },
      { id: 'ad2', nome: 'Cheddar extra', preco: 5 },
      { id: 'ad3', nome: 'Blend extra 180g', preco: 12 },
      { id: 'ad4', nome: 'Ovo', preco: 3 },
      { id: 'ad5', nome: 'Cebola caramelizada', preco: 4 },
      { id: 'ad6', nome: 'Molho extra da casa', preco: 3 },
    ],
  },
  {
    slug: 'mundo-vet',
    nome: 'Mundo Vet',
    nicho: 'petshop',
    whatsapp: '5511997776666',
    corPrincipal: '#2563eb',
    corSecundaria: '#10b981',
    corTerciaria: '#eff6ff',
    heroImage: '/images/mundo-vet.jpg',
    slogan: 'Serviços veterinários e cuidados para pets.',
    endereco: 'Rua dos Bichinhos, 789 — Vila Animal',
    horarioFuncionamento: 'Seg a Sáb · 08h às 19h',
    horarios: ['08:00','08:40','09:20','10:00','10:40','11:20','13:00','13:40','14:20','15:00','15:40','16:20','17:00','17:40','18:20'],
    categorias: [
      {
        nome: 'Banho & Tosa',
        itens: [
          { id: 'mv1', nome: 'Banho Completo (P)', preco: 60, descricao: 'Shampoo neutro, secagem e escovação', duracao: '60 min', imagem: '/images/banho-tosa.jpg' },
          { id: 'mv2', nome: 'Banho + Tosa Higiênica', preco: 90, descricao: 'Banho completo + tosa higiênica', duracao: '90 min' },
          { id: 'mv3', nome: 'Tosa na Tesoura', preco: 110, descricao: 'Tosa estilizada por profissional', duracao: '90 min', imagem: '/images/pet-tosa.jpg' },
          { id: 'mv4', nome: 'Hidratação Capilar', preco: 45, descricao: 'Hidratação profunda para pelagem', duracao: '40 min' },
        ]
      },
      {
        nome: 'Consultas & Cuidados',
        itens: [
          { id: 'mv5', nome: 'Consulta Veterinária', preco: 120, descricao: 'Avaliação completa com veterinário', duracao: '40 min', imagem: '/images/consulta-vet.jpg' },
          { id: 'mv6', nome: 'Vacinação', preco: 80, descricao: 'Vacina + carteirinha atualizada', duracao: '20 min' },
          { id: 'mv7', nome: 'Corte de Unhas', preco: 25, descricao: 'Corte e lixamento de unhas', duracao: '15 min' },
          { id: 'mv8', nome: 'Banho + Consulta (Combo)', preco: 160, descricao: 'Combo cuidado total do pet', duracao: '100 min' },
        ]
      },
    ],
  },
]

export function getEmpresaBySlug(slug) {
  return EMPRESAS.find(e => e.slug === slug) || null
}

export function allItens(empresa) {
  return empresa.categorias.flatMap(c => c.itens.map(i => ({ ...i, categoria: c.nome })))
}
