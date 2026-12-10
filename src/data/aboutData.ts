import { FaFacebookF, FaWhatsapp, FaLinkedinIn, FaInstagram, FaGithub, FaTwitter } from "react-icons/fa";
import type { Language } from "../types/common";

// Note : SocialLink reste ici car spécifique à ce fichier (pas réutilisé ailleurs).
// Si un jour il est réutilisé, le déplacer dans src/types/social.ts
export interface SocialLink {
  icon: React.ComponentType;
  url: string;
  color: string;
}

export interface AboutTexts {
  name: string;
  surname: string;
  imageAlt: string;
  badges: {
    engineer: string;
    developer: string;
  };
  description: {
    intro: string;
    fullStack: string;
    dataEngineering: string;
    middle: string;
    specializations: {
      software: string;
      dataEng: string;
      ai: string;
    };
  };
  buttons: {
    downloadCV: string;
    learnMore: string;
    aboutPath: string;
  };
}

export const aboutTexts: Record<Language, AboutTexts> = {
  fr: {
    name: "HERITIANA",
    surname: "Julien",
    imageAlt: "HERITIANA Julien",
    badges: {
      engineer: "Ingénieur en Intelligence Artificielle",
      developer: "Data Scientist & Développeur Full Stack JS/Python",
    },
    description: {
      intro: "Profil spécialisé en",
      fullStack: "développement full-stack JavaScript et Python",
      dataEngineering: "science des données",
      middle: "Je conçois des solutions techniques fiables, avec une expertise en",
      specializations: {
        software: "Génie Logiciel",
        dataEng: "Data Science",
        ai: "Intelligence Artificielle",
      },
    },
    buttons: {
      downloadCV: "Télécharger mon CV",
      learnMore: "En savoir plus",
      aboutPath: "/apropos",
    },
  },
  en: {
    name: "HERITIANA",
    surname: "Julien",
    imageAlt: "HERITIANA Julien",
    badges: {
      engineer: "AI Engineer",
      developer: "Data Scientist & Full Stack JS/Python Developer",
    },
    description: {
      intro: "Specialized in",
      fullStack: "JavaScript and Python full-stack development",
      dataEngineering: "data science",
      middle: "I build reliable technical solutions, with a focus on",
      specializations: {
        software: "Software Engineering",
        dataEng: "Data Science",
        ai: "Artificial Intelligence",
      },
    },
    buttons: {
      downloadCV: "Download my CV",
      learnMore: "Learn more",
      aboutPath: "/about",
    },
  },
  de: {
    name: "HERITIANA",
    surname: "Julien",
    imageAlt: "HERITIANA Julien",
    badges: {
      engineer: "KI-Ingenieur",
      developer: "Data Scientist & Full-Stack-Entwickler für JS/Python",
    },
    description: {
      intro: "Spezialisiert auf",
      fullStack: "Full-Stack-Entwicklung mit JavaScript und Python",
      dataEngineering: "Data Science",
      middle: "Ich entwickle zuverlässige technische Lösungen mit Schwerpunkt auf",
      specializations: {
        software: "Softwaretechnik",
        dataEng: "Data Science",
        ai: "Künstliche Intelligenz",
      },
    },
    buttons: {
      downloadCV: "Lebenslauf herunterladen",
      learnMore: "Mehr erfahren",
      aboutPath: "/ueber-mich",
    },
  },
};

// Expertises pour le typewriter
export const expertises: Record<Language, string[]> = {
  fr: [
    "Data Scientist — analyse et valorisation des données",
    "Automatisation de workflows et de processus",
    "Développement Full Stack JavaScript & Python",
  ],
  en: [
    "Data Scientist — data analysis and insights",
    "Workflow and process automation",
    "JavaScript & Python Full Stack Development",
  ],
  de: [
    "Data Scientist — Datenanalyse und Erkenntnisse",
    "Automatisierung von Workflows und Prozessen",
    "Full-Stack-Entwicklung mit JavaScript & Python",
  ],
};

// Liens sociaux (identiques dans toutes les langues)
export const socialLinks: SocialLink[] = [
  { icon: FaFacebookF, url: "https://www.facebook.com/HeritianaJuli", color: "#1877F2" },
  { icon: FaWhatsapp, url: "https://wa.me/0344092549", color: "#25D366" },
  { icon: FaLinkedinIn, url: "https://www.linkedin.com/in/heritiana-julien-0a0132358/", color: "#0A66C2" },
  { icon: FaInstagram, url: "https://www.instagram.com/heritiana586/", color: "#E1306C" },
  { icon: FaGithub, url: "https://github.com/momode12", color: "#181717" },
  { icon: FaTwitter, url: "https://x.com/Heritiana586", color: "#1DA1F2" },
];