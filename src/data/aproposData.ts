import type { Language } from "../types/common";

export interface AproposTexts {
  name: string;
  role: string;
  intro: {
    before: string;
    afterName: string;
    afterStudy: string;
    programming: string;
    midData: string;
    data: string;
    andAI: string;
    ai: string;
    end: string;
  };
  intro2: {
    before: string;
    dataScience: string;
    mid: string;
    dataAnalysis: string;
    andAuto: string;
    automation: string;
    end: string;
  };
  conclusion: {
    before: string;
    digitalTransformation: string;
    end: string;
  };
}

export const aproposTexts: Record<Language, AproposTexts> = {
  fr: {
    name: "HERITIANA Julien",
    role: "Ingénieur en Intelligence Artificielle",
    intro: {
      before: "Je m'appelle",
      afterName: ",",
      afterStudy: ". Je conçois des solutions en",
      programming: "développement full-stack JavaScript et Python",
      midData: ", en",
      data: "science des données",
      andAI: "et en",
      ai: "intelligence artificielle",
      end: ".",
    },
    intro2: {
      before: "Je m'intéresse également à la",
      dataScience: "science des données",
      mid: ", à",
      dataAnalysis: "l'analyse de données",
      andAuto: "et à",
      automation: "l'automatisation",
      end: ", pour créer des solutions utiles et automatiser les tâches répétitives.",
    },
    conclusion: {
      before: "Soutenir la",
      digitalTransformation: "transformation numérique",
      end: "par le développement de solutions logicielles modernes.",
    },
  },
  en: {
    name: "HERITIANA Julien",
    role: "an Artificial Intelligence Engineer",
    intro: {
      before: "My name is",
      afterName: ",",
      afterStudy: ". I build solutions through",
      programming: "JavaScript and Python full-stack development",
      midData: ",",
      data: "data science",
      andAI: "and",
      ai: "artificial intelligence",
      end: ".",
    },
    intro2: {
      before: "I am also interested in",
      dataScience: "data science",
      mid: ",",
      dataAnalysis: "data analysis",
      andAuto: "and",
      automation: "automation",
      end: ", building useful solutions and automating repetitive tasks.",
    },
    conclusion: {
      before: "Supporting",
      digitalTransformation: "digital transformation",
      end: "through the development of modern software solutions.",
    },
  },
  de: {
    name: "HERITIANA Julien",
    role: "KI-Ingenieur",
    intro: {
      before: "Mein Name ist",
      afterName: ",",
      afterStudy: ". Ich entwickle Lösungen mit",
      programming: "Full-Stack-Entwicklung mit JavaScript und Python",
      midData: ",",
      data: "Data Science",
      andAI: "und",
      ai: "künstlicher Intelligenz",
      end: ".",
    },
    intro2: {
      before: "Ich interessiere mich auch für",
      dataScience: "Data Science",
      mid: ",",
      dataAnalysis: "Datenanalyse",
      andAuto: "und",
      automation: "Automatisierung",
      end: ", um nützliche Lösungen zu entwickeln und wiederkehrende Aufgaben zu automatisieren.",
    },
    conclusion: {
      before: "Unterstützung der",
      digitalTransformation: "digitalen Transformation",
      end: "durch die Entwicklung moderner Softwarelösungen.",
    },
  },
};