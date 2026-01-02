export interface Lesson {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  releaseDate: string; // ISO string
  duration: string;
  thumbnail: string;
  videoUrl?: string;
  audioUrl?: string;
  content: {
    type: 'text' | 'list' | 'quote' | 'highlight';
    title?: string;
    text?: string;
    items?: string[];
    author?: string;
  }[];
}

export const lessons: Lesson[] = [
  {
    id: 1,
    title: "Fundamentos da Análise Corporal",
    subtitle: "O Mapa da Mente Humana",
    description: "Descubra como o formato do corpo revela a mente e entenda o processo de mielinização.",
    releaseDate: "2026-01-12T00:00:00-03:00",
    duration: "60 min",
    thumbnail: "/images/lesson-1-thumb.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
    audioUrl: "https://priscilla-moreira.com/imagens/audio-cpl1.m4a",
    content: [
      {
        type: "text",
        title: "Bem-vindo à Visão de Raio-X",
        text: "Nesta aula, você descobriu que ler pessoas não é um dom sobrenatural. O formato do corpo humano é determinado por um processo biológico chamado mielinização da medula espinhal."
      },
      {
        type: "quote",
        text: "Tudo o que você viveu, desde o útero até os 5 anos de idade, moldou o corpo que você tem hoje. O seu corpo é uma armadura criada para proteger a sua mente das dores que você sentiu na infância.",
        author: "Priscilla Moreira"
      },
      {
        type: "highlight",
        title: "Conceito Chave: O Processo de Mielinização",
        text: "Ocorre do útero aos 5 anos. Cada etapa molda uma parte do corpo e define um traço de caráter predominante."
      },
      {
        type: "list",
        title: "Os 5 Traços de Caráter",
        items: [
          "Esquizoide: Criatividade e lógica (Dor: Rejeição)",
          "Oral: Comunicação e acolhimento (Dor: Abandono)",
          "Psicopata: Liderança e negociação (Dor: Manipulação)",
          "Masoquista: Planejamento e consistência (Dor: Humilhação)",
          "Rígido: Agilidade e perfeição (Dor: Traição)"
        ]
      }
    ]
  },
  {
    id: 2,
    title: "O Corpo Grita (Psicossomática)",
    subtitle: "Quando a boca cala, o corpo fala",
    description: "Entenda a relação entre doenças físicas e conflitos emocionais não resolvidos.",
    releaseDate: "2026-01-14T00:00:00-03:00",
    duration: "55 min",
    thumbnail: "/images/lesson-2-thumb.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
    content: [
      {
        type: "text",
        title: "A Biologia do Comportamento",
        text: "O corpo não é aleatório. Ele reflete as necessidades neurológicas vividas em 5 fases de desenvolvimento. Se a necessidade não foi atendida, o corpo criou uma defesa física e comportamental."
      },
      {
        type: "highlight",
        title: "Lateralidade Corporal",
        text: "Lado Direito (Pai/Trabalho) vs Lado Esquerdo (Mãe/Família). Sintomas em lados específicos indicam a origem do conflito."
      },
      {
        type: "list",
        title: "Sinais de Alerta",
        items: [
          "Dores de cabeça constantes: Excesso de controle (Traço Rígido/Masoquista)",
          "Problemas digestivos: Dificuldade em 'digerir' situações (Traço Oral)",
          "Tensões nos ombros: Carregar o mundo nas costas (Traço Masoquista)"
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Fisiognomia (Leitura de Rosto)",
    subtitle: "O Mapa dos 3 Andares",
    description: "Aprenda a ler o caráter e a história de uma pessoa apenas observando seu rosto.",
    releaseDate: "2026-01-16T00:00:00-03:00",
    duration: "55 min",
    thumbnail: "/images/lesson-3-thumb.jpg",
    videoUrl: "https://www.youtube.com/embed/rNHjTg5vvVk",
    content: [
      {
        type: "text",
        title: "O Rosto como Outdoor",
        text: "O rosto é a única parte que não escondemos com roupa. Ele é um painel de controle biológico que mostra, em tempo real, quem você é e o que tenta esconder."
      },
      {
        type: "list",
        title: "Os 3 Andares da Face",
        items: [
          "1º Andar (Zona do Pensar): Da raiz do cabelo às sobrancelhas. Intelecto e razão.",
          "2º Andar (Zona do Sentir): Das sobrancelhas à ponta do nariz. Emoção e afeto.",
          "3º Andar (Zona do Agir): Da ponta do nariz ao queixo. Instinto e ambição."
        ]
      },
      {
        type: "highlight",
        title: "Dica Prática",
        text: "Olhe para as sobrancelhas: Grossas indicam força e impulso. Finas indicam delicadeza ou baixa vitalidade."
      }
    ]
  },
  {
    id: 4,
    title: "Carreira e Atuação Profissional",
    subtitle: "Transformando Conhecimento em Missão",
    description: "Descubra como atuar profissionalmente como Analista Corporal e ajudar pessoas.",
    releaseDate: "2026-01-18T00:00:00-03:00",
    duration: "60 min",
    thumbnail: "/images/lesson-4-thumb.jpg",
    videoUrl: "https://www.youtube.com/embed/u4O9RG5J11w",
    content: [
      {
        type: "text",
        title: "O Cenário Atual",
        text: "O mercado de saúde emocional vive um momento crítico. O Brasil é considerado o país mais ansioso do mundo pela OMS."
      },
      {
        type: "list",
        title: "Áreas de Atuação",
        items: [
          "Terapia Individual: Atendimentos presenciais ou online",
          "Corporativo & RH: Treinamentos e realocação baseada em traços",
          "Grupos Terapêuticos: Dinâmicas de grupo e resolução de conflitos"
        ]
      },
      {
        type: "quote",
        text: "Só um terapeuta curado pode curar.",
        author: "Priscilla Moreira"
      }
    ]
  }
];

export function isLessonUnlocked(releaseDate: string): boolean {
  // For demo purposes, we can uncomment the line below to unlock all lessons
  return true;
  
  /* 
  const now = new Date();
  const release = new Date(releaseDate);
  return now >= release;
  */
}

export function getDaysUntilRelease(releaseDate: string): number {
  const now = new Date();
  const release = new Date(releaseDate);
  const diffTime = Math.abs(release.getTime() - now.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
}
