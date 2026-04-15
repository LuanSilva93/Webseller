import { Benefit, Testimonial, Module, Course } from './types';

export const BENEFITS: Benefit[] = [
  {
    id: '1',
    title: 'Método simples e direto',
    description: 'Sem enrolação. Passo a passo do zero ao primeiro cliente.',
    icon: 'Zap',
  },
  {
    id: '2',
    title: 'Pode começar com celular',
    description: 'Não precisa de um computador caro para começar a faturar.',
    icon: 'Smartphone',
  },
  {
    id: '3',
    title: 'Sem precisar aparecer',
    description: 'Crie um negócio lucrativo nos bastidores, se preferir.',
    icon: 'UserX',
  },
  {
    id: '4',
    title: 'Ideal para iniciantes',
    description: 'Mesmo que você nunca tenha criado um site na vida.',
    icon: 'Target',
  },
  {
    id: '5',
    title: 'Aplicação imediata',
    description: 'Assista às aulas e já coloque em prática no mesmo dia.',
    icon: 'Clock',
  },
  {
    id: '6',
    title: 'Possibilidade real de renda',
    description: 'Mercado com alta demanda e poucos profissionais qualificados.',
    icon: 'DollarSign',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Lucas Andrade',
    text: 'Eu não sabia nada sobre sites. Em 2 semanas fechei meu primeiro cliente por R$500.',
    result: 'Primeiro cliente em 14 dias',
  },
  {
    id: '2',
    name: 'Mariana Souza',
    text: 'Já fiz 3 vendas só pelo Direct. Muito mais simples do que pensei.',
    result: '3 vendas em 1 mês',
  },
  {
    id: '3',
    name: 'Rafael Lima',
    text: 'Comecei pelo celular e já tive retorno. O suporte é sensacional.',
    result: 'Retorno rápido',
  },
];

export const MODULES: Module[] = [
  {
    id: '1',
    title: 'Mentalidade e Mercado',
    description: 'Entenda como funciona o mercado de sites e como se posicionar.',
  },
  {
    id: '2',
    title: 'Criação de Sites sem Código',
    description: 'Aprenda a usar ferramentas visuais para criar sites profissionais.',
  },
  {
    id: '3',
    title: 'Instagram para Vendas',
    description: 'Transforme seu perfil em uma vitrine que atrai clientes.',
  },
  {
    id: '4',
    title: 'Prospecção e Fechamento',
    description: 'Scripts e estratégias para fechar clientes no Direct.',
  },
];

export const COURSE: Course = {
  name: 'Método Webseller',
  description: 'Aprenda a Criar Sites Profissionais e Fechar Clientes Pelo Instagram, Mesmo Começando do Zero',
  price: 197,
  benefits: BENEFITS,
  modules: MODULES,
};

export const CONTACT_LINKS = {
  instagram: 'https://instagram.com/seu_perfil',
  whatsapp: 'https://wa.me/5500000000000',
  checkout: 'https://pay.hotmart.com/exemplo',
  call: 'https://calendly.com/luanvinisilva93/30min',
};
