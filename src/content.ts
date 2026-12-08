// Todo o texto e contato da página fica aqui. Para mudar a LP, comece por este arquivo.
import escritorio from './assets/images/escritorio.webp'
import socios from './assets/images/socios.webp'

export const brand = {
  name: 'Moraes & Lima',
  whatsapp: '5500000000000', // trocar pelo número real do escritório (só dígitos, com DDI e DDD)
  email: 'contato@moraeslima.adv.br',
}

export const nav = [
  { label: 'Atuação', href: '#atuacao' },
  { label: 'Sócios', href: '#socios' },
  { label: 'Como trabalhamos', href: '#processo' },
  { label: 'Contato', href: '#contato' },
]

export const hero = {
  eyebrow: 'Advocacia empresarial e de família desde 1998',
  lead: 'Conselho jurídico claro para decisões que não admitem erro.',
  image: escritorio,
  imageAlt: 'Biblioteca do escritório com paredes verdes, estantes de madeira e mesa de pedra',
  outroTitle: 'Decisões difíceis pedem\nconselho claro.',
  promises: [
    { title: 'Resposta em até 1 dia útil', text: 'Toda mensagem recebe retorno de um advogado, não de um robô.' },
    { title: 'Honorários por escrito', text: 'Você conhece o valor antes de assinarmos qualquer coisa.' },
    { title: 'Presencial ou online', text: 'Reuniões no escritório ou por vídeo, no horário que funcionar para você.' },
  ],
}

export const areas = {
  title: 'Onde podemos\najudar.',
  lead: 'Atendemos empresas e famílias. Cada área tem um advogado responsável, que acompanha o caso do começo ao fim.',
  items: [
    { name: 'Direito Empresarial', text: 'Contratos, sociedades, reestruturações e prevenção de litígios para empresas de todos os portes.', topics: ['Contratos sociais', 'Fusões e aquisições', 'Recuperação de crédito'] },
    { name: 'Família e Sucessões', text: 'Divórcio, guarda, inventário e planejamento sucessório conduzidos com discrição.', topics: ['Divórcio consensual', 'Inventário em cartório', 'Holding familiar'] },
    { name: 'Trabalhista para empresas', text: 'Defesa em reclamações trabalhistas e auditoria preventiva das rotinas de RH.', topics: ['Defesa em ações', 'Auditoria de RH', 'Acordos'] },
    { name: 'Imobiliário', text: 'Compra e venda, locação comercial, regularização de imóveis e incorporações.', topics: ['Due diligence', 'Locação comercial', 'Regularização'] },
    { name: 'Contratos e negociações', text: 'Redação e revisão de contratos e presença em mesas de negociação.', topics: ['Revisão de contratos', 'Negociação', 'Notificações'] },
  ],
}

export const partners = {
  title: 'Uma banca pequena,\nde propósito.',
  text: 'Preferimos atender menos clientes e conhecer cada caso a fundo. Os dois sócios participam de todas as estratégias, e você sempre sabe quem está cuidando do seu processo.',
  image: socios,
  imageAlt: 'Helena Moraes e Ricardo Lima, sócios do escritório',
  people: [
    { name: 'Helena Moraes', role: 'Sócia fundadora. Direito Empresarial e Contratos.' },
    { name: 'Ricardo Lima', role: 'Sócio fundador. Família, Sucessões e Imobiliário.' },
  ],
}

export const process = {
  title: 'Do primeiro contato\nà solução.',
  lead: 'Um processo simples, combinado por escrito, para você nunca ficar sem saber o que está acontecendo.',
  steps: [
    { title: 'Primeira conversa', text: 'Em 30 minutos entendemos o caso e dizemos com franqueza se podemos ajudar.' },
    { title: 'Diagnóstico por escrito', text: 'Você recebe um parecer simples com riscos, caminhos possíveis e prazos.' },
    { title: 'Honorários claros', text: 'Proposta fechada antes de começar. Nada de surpresa na fatura.' },
    { title: 'Acompanhamento', text: 'Relatório mensal do andamento e um advogado responsável pelo seu caso.' },
  ],
}

export const proof = {
  quote: 'Eles explicaram cada risco antes de assinarmos. Fechamos a venda da empresa com tranquilidade e sem nenhuma pendência depois.',
  author: 'Paulo Henrique S.',
  detail: 'Empresário do setor de alimentos',
  cases: [
    { area: 'Empresarial', title: 'Reestruturação societária', text: 'Rede regional de farmácias com 14 lojas reorganizada em uma holding familiar.' },
    { area: 'Sucessões', title: 'Inventário sem ação judicial', text: 'Partilha entre cinco herdeiros concluída em cartório, em quatro meses.' },
    { area: 'Trabalhista', title: 'Passivo reduzido', text: 'Acordos e defesas que reduziram em 70% o passivo de uma indústria metalúrgica.' },
  ],
}

export const faq = {
  title: 'Perguntas\nfrequentes.',
  items: [
    { q: 'Quanto custa a primeira conversa?', a: 'A primeira conversa de 30 minutos é gratuita, presencial ou por vídeo. Nela dizemos se o caso é para nós e como seria o trabalho.' },
    { q: 'Vocês atendem online?', a: 'Sim. Reuniões, assinaturas e acompanhamento podem ser feitos inteiramente online, com a mesma equipe.' },
    { q: 'Como são definidos os honorários?', a: 'Depois do diagnóstico, enviamos uma proposta fechada por escrito, seguindo a tabela da OAB. Nada começa sem a sua aprovação.' },
    { q: 'Atendem casos de outras cidades?', a: 'Sim. Atuamos em todo o estado e, quando necessário, trabalhamos com correspondentes de confiança em outras comarcas.' },
  ],
}

export const contact = {
  title: 'Vamos conversar\nsobre o seu caso.',
  text: 'Conte em poucas linhas o que está acontecendo. Um dos sócios responde em até 1 dia útil para marcar a primeira conversa.',
  info: ['Av. Higienópolis, 1100, sala 804', 'Segunda a sexta, das 9h às 18h'],
  subjects: areas.items.map((a) => a.name),
}

export const footer = {
  columns: [
    { title: 'Escritório', items: ['Atuação', 'Sócios', 'Como trabalhamos'] },
    { title: 'Contato', items: ['WhatsApp', 'E-mail', 'LinkedIn'] },
    { title: 'Atendimento', items: ['Seg a sex, 9h às 18h', 'Presencial ou online'] },
  ],
  legal: '© 2026 Moraes & Lima Advocacia. Projeto conceitual de portfólio. Conteúdo informativo, conforme as regras de publicidade da OAB.',
}
