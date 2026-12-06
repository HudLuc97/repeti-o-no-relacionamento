export const WHATSAPP_PHONE = '5521974569439';
export const WHATSAPP_DISPLAY = '(21) 97456-9439';
export const DEFAULT_WHATSAPP_MESSAGE = 'Tenho interesse na terapia ';
export const WHATSAPP_URL =
  'https://wa.me/5521974569439?text=Tenho%20interesse%20na%20terapia%20';

export function buildWhatsAppUrl(_customMessage?: string): string {
  return WHATSAPP_URL;
}

export interface SceneItem {
  id: string;
  image: string;
  title: string;
  subtitle: string;
}

export const SCENES: SceneItem[] = [
  {
    id: 'historia',
    image: '/images/image_02.jpg',
    title: '“Por que eu sempre acabo na mesma história?”',
    subtitle: 'Pessoas diferentes, a mesma dor.',
  },
  {
    id: 'comecar',
    image: '/images/image_03.jpg',
    title: 'Você quer sair desse ciclo, mas não sabe por onde começar.',
    subtitle: 'Muitas vezes, o primeiro passo é o mais difícil.',
  },
  {
    id: 'parceiro',
    image: '/images/image_04.jpg',
    title: 'Você muda de parceiro, mas a dor continua a mesma.',
    subtitle: 'Algo se repete dentro de você.',
  },
  {
    id: 'elaborar',
    image: '/images/image_05.jpg',
    title: 'O que você não consegue elaborar pode continuar se repetindo.',
    subtitle: 'E pesa em silêncio.',
  },
];

export interface PatternItem {
  number: string;
  title: string;
  description: string;
}

export const PATTERNS: PatternItem[] = [
  {
    number: '01',
    title: 'Parceiros indisponíveis',
    description:
      'Você se esforça cada vez mais para conquistar um amor que parece sempre distante.',
  },
  {
    number: '02',
    title: 'Necessidade de agradar',
    description:
      'Dizer “não” soa como perder a relação. O amor se confunde com sacrifício.',
  },
  {
    number: '03',
    title: 'Medo de abandono',
    description:
      'Uma mensagem sem resposta vira alarme. Você busca garantias o tempo todo.',
  },
  {
    number: '04',
    title: 'Responsabilidade só sua',
    description:
      'É você quem inicia a conversa, pede desculpas e mantém tudo funcionando.',
  },
  {
    number: '05',
    title: 'Silêncio sobre o que sente',
    description:
      'O que não é dito reaparece como irritação, ressentimento ou explosão.',
  },
  {
    number: '06',
    title: 'Aproximar e afastar',
    description:
      'A proximidade assusta; a distância angustia. A relação fica instável.',
  },
  {
    number: '07',
    title: 'Ir cedo ou ficar demais',
    description:
      'Opostos na aparência, ambos podem tentar evitar o mesmo sofrimento.',
  },
];

export interface ProcessOffering {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_OFFERINGS: ProcessOffering[] = [
  {
    number: '01',
    title: 'Escuta sem julgamento',
    description:
      'Um lugar onde você pode falar do que sente sem precisar agradar ou se defender.',
  },
  {
    number: '02',
    title: 'Reconhecer seus padrões',
    description:
      'Perceber, com clareza, o sentimento que volta e o que você faz quando ele aparece.',
  },
  {
    number: '03',
    title: 'Compreender sua origem',
    description:
      'Ligar o presente às experiências afetivas que marcaram o modo como você aprendeu a amar e confiar.',
  },
  {
    number: '04',
    title: 'Entender suas escolhas',
    description:
      'Descobrir por que certas pessoas e situações parecem tão familiares, mesmo quando machucam.',
  },
  {
    number: '05',
    title: 'Uma nova experiência de vínculo',
    description:
      'A relação terapêutica é, ela mesma, uma experiência nova: você pode dizer o que precisa e ser acolhida.',
  },
  {
    number: '06',
    title: 'Novas respostas',
    description:
      'Expressar necessidades, estabelecer limites e tolerar a distância sem entrar em desespero.',
  },
];

export interface ReflectionQuestion {
  number: string;
  question: string;
  prompts: string;
  insight: string;
}

export const REFLECTION_QUESTIONS: ReflectionQuestion[] = [
  {
    number: '01',
    question: 'O que costuma se repetir nos meus relacionamentos?',
    prompts: 'Rejeição, abandono, solidão, insegurança, medo de não ser suficiente?',
    insight:
      'Nomear a emoção que sempre retorna é o primeiro sinal de que a repetição tem uma lógica afetiva por trás.',
  },
  {
    number: '02',
    question: 'O que eu faço quando esse sentimento aparece?',
    prompts: 'Agrado, insisto, cobro, me calo, me afasto, assumo toda a responsabilidade?',
    insight:
      'Essas reações costumam ser defesas antigas tentando proteger você da dor de perder o vínculo.',
  },
  {
    number: '03',
    question: 'O que tenho medo que aconteça se eu agir diferente?',
    prompts: 'Perder o parceiro, provocar uma discussão, ser rejeitada?',
    insight:
      'Muitas vezes o ciclo se mantém porque o novo ainda parece mais ameaçador do que um sofrimento já conhecido.',
  },
  {
    number: '04',
    question: 'O que preciso aprender a fazer de outra maneira?',
    prompts: 'Pedir, impor limites, tolerar a distância, reconhecer a falta de reciprocidade.',
    insight:
      'No espaço terapêutico, você constrói segurança emocional para sustentar essas novas respostas no dia a dia.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'nao-sei-errado',
    question: 'Preciso saber exatamente o que está errado para começar?',
    answer:
      'Não. Você pode chegar apenas com a sensação de que “algo se repete”. Investigar isso é justamente o trabalho da terapia.',
  },
  {
    id: 'so-passado',
    question: 'Terapia é só ficar falando do passado?',
    answer:
      'A história importa porque ela se repete no presente: na forma como você ama, escolhe, confia e reage. O foco é compreender o que continua vivo hoje.',
  },
  {
    id: 'ja-entendo',
    question: 'E se eu já entendo meus padrões e mesmo assim repito?',
    answer:
      'Isso é muito comum. Entender com a razão nem sempre transforma a experiência emocional. O processo terapêutico trabalha justamente esse ponto.',
  },
  {
    id: 'sigilo',
    question: 'Minha conversa é sigilosa?',
    answer:
      'Sim. O atendimento é conduzido com sigilo e acolhimento, e você pode tirar suas dúvidas pelo WhatsApp antes de decidir.',
  },
];
