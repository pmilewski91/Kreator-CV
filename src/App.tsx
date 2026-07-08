import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase,
  GraduationCap,
  Code2,
  Globe,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Download,
  Copy,
  Check,
  Plus,
  Trash2,
  Printer,
  Sparkles,
  Eye,
  FileCode,
  Layout,
  RefreshCw,
  Edit,
  User,
  PlusCircle,
  FileText,
  Heart,
  Upload,
  Image as ImageIcon
} from 'lucide-react';

// Interfaces for our CV Structure
interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

interface Education {
  school: string;
  degree: string;
  period: string;
  description?: string;
}

interface SkillCategory {
  category: string;
  items: string[];
}

interface Language {
  name: string;
  level: string;
}

interface CVData {
  photo?: string;
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  website: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: SkillCategory[];
  languages: Language[];
  clause: string;
}

// Preset CV Data in Polish
const PRESETS: Record<string, { label: string; icon: string; data: CVData }> = {
  developer: {
    label: 'Programista Full-Stack',
    icon: '💻',
    data: {
      photo: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><defs><linearGradient id='gd' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' stop-color='%2338bdf8'/><stop offset='100%' stop-color='%230284c7'/></linearGradient></defs><rect width='120' height='120' fill='url(%23gd)'/><circle cx='60' cy='48' r='20' fill='%23ffffff'/><path d='M60 74c-18 0-30 10-30 22v4h60v-4c0-12-12-22-30-22z' fill='%23ffffff' opacity='0.9'/></svg>",
      name: 'Jan Kowalski',
      title: 'Starszy Programista Full-Stack (Senior Developer)',
      email: 'jan.kowalski@email.com',
      phone: '+48 501 234 567',
      location: 'Warszawa, Polska',
      linkedin: 'linkedin.com/in/jankowalski',
      github: 'github.com/jankowalski',
      website: 'jankowalski.dev',
      summary: 'Doświadczony programista Full-Stack z ponad 6-letnim stażem w projektowaniu, wdrażaniu i optymalizacji skalowalnych aplikacji webowych. Specjalizuję się w ekosystemie JavaScript/TypeScript (React, Node.js, Next.js) oraz architekturze chmurowej (AWS). Pasjonat czystego kodu (Clean Code), wzorców projektowych i automatyzacji procesów CI/CD.',
      experience: [
        {
          company: 'TechSolutions S.A.',
          role: 'Starszy Programista TypeScript (Senior Developer)',
          period: '2022 - obecnie',
          description: [
            'Kierowanie 4-osobowym zespołem deweloperów przy tworzeniu nowoczesnej platformy SaaS.',
            'Optymalizacja wydajności front-endu (React, Vite), co przyniosło 35% przyspieszenie czasu ładowania (LCP).',
            'Architektura i wdrożenie mikroserwisów w Node.js obsługujących ponad 100k aktywnych użytkowników dziennie.',
            'Wprowadzenie dobrych praktyk testowania (Jest, Playwright), co zmniejszyło liczbę błędów produkcyjnych o 40%.'
          ]
        },
        {
          company: 'WebCrafters sp. z o.o.',
          role: 'Programista Full-Stack (Mid Developer)',
          period: '2020 - 2022',
          description: [
            'Rozwijanie i utrzymanie aplikacji e-commerce opartej na technologiach React i NestJS.',
            'Integracja systemów płatności (Stripe, PayU) oraz zewnętrznych systemów ERP/CRM.',
            'Współpraca z projektantami UX/UI przy wdrażaniu responsywnych, łatwo dostępnych interfejsów zgodnych z WCAG.'
          ]
        },
        {
          company: 'DevStart sp. z o.o.',
          role: 'Młodszy Programista Node.js',
          period: '2019 - 2020',
          description: [
            'Tworzenie i dokumentowanie restowych API (Express.js, Swagger).',
            'Współpraca przy migracji relacyjnych baz danych PostgreSQL oraz optymalizacji zapytań SQL.'
          ]
        }
      ],
      education: [
        {
          school: 'Politechnika Warszawska',
          degree: 'Studia Magisterskie, Informatyka stosowana',
          period: '2018 - 2020'
        },
        {
          school: 'Politechnika Warszawska',
          degree: 'Studia Inżynierskie, Informatyka',
          period: '2014 - 2018'
        }
      ],
      skills: [
        { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'HTML5/CSS3'] },
        { category: 'Backend', items: ['Node.js', 'NestJS', 'Express.js', 'REST API', 'GraphQL', 'Prisma'] },
        { category: 'Bazy danych', items: ['PostgreSQL', 'MongoDB', 'Redis', 'SQL'] },
        { category: 'DevOps & Narzędzia', items: ['AWS (S3, EC2, Lambda)', 'Docker', 'GitHub Actions', 'Git', 'Linux'] }
      ],
      languages: [
        { name: 'Angielski', level: 'C1 (Biegły w mowie i piśmie)' },
        { name: 'Niemiecki', level: 'B1 (Średniozaawansowany)' }
      ],
      clause: 'Wyrażam zgodę na przetwarzanie moich danych osobowych dla potrzeb niezbędnych do realizacji procesu rekrutacji (zgodnie z ustawą z dnia 10 maja 2018 roku o ochronie danych osobowych (Dz. Ustaw z 2018 r. poz. 1000) oraz zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. w sprawie ochrony osób fizycznych w związku z przetwarzaniem danych osobowych i w sprawie swobodnego przepływu takich danych oraz uchylenia dyrektywy 95/46/WE (RODO)).'
    }
  },
  marketing: {
    label: 'Specjalista ds. Marketingu',
    icon: '📈',
    data: {
      photo: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><defs><linearGradient id='gm' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' stop-color='%23fb7185'/><stop offset='100%' stop-color='%23db2777'/></linearGradient></defs><rect width='120' height='120' fill='url(%23gm)'/><circle cx='60' cy='48' r='20' fill='%23ffffff'/><path d='M60 74c-18 0-30 10-30 22v4h60v-4c0-12-12-22-30-22z' fill='%23ffffff' opacity='0.9'/></svg>",
      name: 'Anna Nowak',
      title: 'Starszy Specjalista ds. Marketingu Cyfrowego',
      email: 'anna.nowak@email.com',
      phone: '+48 602 987 654',
      location: 'Kraków, Polska',
      linkedin: 'linkedin.com/in/annanowak',
      github: '',
      website: 'annanowak-marketing.pl',
      summary: 'Dynamiczna i zorientowana na wyniki specjalistka ds. marketingu online z ponad 5-letnim doświadczeniem w branży technologicznej i e-commerce. Ekspertka w zakresie strategii pozyskiwania użytkowników (Growth Hacking), kampanii Performance (Google Ads, Meta Ads) oraz zaawansowanej analizy danych marketingowych.',
      experience: [
        {
          company: 'GrowthMedia sp. z o.o.',
          role: 'Senior Performance Marketing Specialist',
          period: '2023 - obecnie',
          description: [
            'Samodzielne planowanie, wdrażanie i optymalizacja budżetów reklamowych o łącznej wartości ponad 60k PLN miesięcznie.',
            'Zwiększenie współczynnika konwersji (CR) o 28% dzięki systematycznym testom A/B stron lądowania.',
            'Wdrożenie zaawansowanych, wielokanałowych lejków marketingowych dla partnerów z sektora B2B SaaS.'
          ]
        },
        {
          company: 'EcoShop Online',
          role: 'Specjalista ds. E-commerce Marketingu',
          period: '2020 - 2023',
          description: [
            'Koordynowanie działań SEO, co przełożyło się na wzrost ruchu organicznego o 65% rok do roku.',
            'Zarządzanie marką w kanałach Social Media i współpraca z kluczowymi influencerami.',
            'Tworzenie spersonalizowanych kampanii email marketingowych (Klaviyo) z unikalnym open rate na poziomie 25%.'
          ]
        }
      ],
      education: [
        {
          school: 'Uniwersytet Jagielloński w Krakowie',
          degree: 'Studia Magisterskie, Zarządzanie i Komunikacja Społeczna (spec. Marketing)',
          period: '2017 - 2019'
        },
        {
          school: 'Uniwersytet Jagielloński w Krakowie',
          degree: 'Studia Licencjackie, Dziennikarstwo i Komunikacja Medialna',
          period: '2014 - 2017'
        }
      ],
      skills: [
        { category: 'Reklama & Media', items: ['Google Ads', 'Meta Ads Manager', 'LinkedIn Campaign', 'TikTok Ads'] },
        { category: 'Analityka', items: ['Google Analytics 4', 'Google Tag Manager', 'Looker Studio', 'A/B Testing'] },
        { category: 'SEO & Content', items: ['WordPress', 'Senuto', 'Ahrefs', 'Surfer SEO', 'Copywriting'] },
        { category: 'Marketing Automation', items: ['Klaviyo', 'Mailchimp', 'HubSpot'] }
      ],
      languages: [
        { name: 'Angielski', level: 'C1 (Certyfikat CAE)' },
        { name: 'Hiszpański', level: 'A2 (Podstawowy)' }
      ],
      clause: 'Wyrażam zgodę na przetwarzanie moich danych osobowych dla potrzeb niezbędnych do realizacji procesu rekrutacji (zgodnie z ustawą z dnia 10 maja 2018 roku o ochronie danych osobowych (Dz. Ustaw z 2018 r. poz. 1000) oraz zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. w sprawie ochrony osób fizycznych w związku z przetwarzaniem danych osobowych i w sprawie swobodnego przepływu takich danych oraz uchylenia dyrektywy 95/46/WE (RODO)).'
    }
  },
  admin: {
    label: 'Office Manager / Administracja',
    icon: '🏢',
    data: {
      photo: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><defs><linearGradient id='ga' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' stop-color='%232dd4bf'/><stop offset='100%' stop-color='%230d9488'/></linearGradient></defs><rect width='120' height='120' fill='url(%23ga)'/><circle cx='60' cy='48' r='20' fill='%23ffffff'/><path d='M60 74c-18 0-30 10-30 22v4h60v-4c0-12-12-22-30-22z' fill='%23ffffff' opacity='0.9'/></svg>",
      name: 'Maria Wiśniewska',
      title: 'Specjalista ds. Administracji i Obsługi Biura',
      email: 'maria.wisniewska@email.com',
      phone: '+48 703 456 789',
      location: 'Wrocław, Polska',
      linkedin: 'linkedin.com/in/mariawisniewska',
      github: '',
      website: '',
      summary: 'Zorganizowana, energiczna i komunikatywna specjalistka ds. administracji z bogatym doświadczeniem w koordynacji procesów biurowych i wsparciu zarządu. Cechuje mnie wysoka kultura osobista, doskonałe umiejętności planowania oraz biegłość w obsłudze pakietu MS Office i narzędzi CRM. Zorientowana na budowanie sprawnego i przyjaznego środowiska pracy.',
      experience: [
        {
          company: 'GlobalCorp Wrocław',
          role: 'Office Manager / Kierownik Biura',
          period: '2021 - obecnie',
          description: [
            'Kompleksowe zarządzanie codziennym funkcjonowaniem biura o powierzchni 600m² dla zespołu liczącego ponad 80 osób.',
            'Nadzór nad obiegiem dokumentów księgowych, umów, faktur oraz ścisła współpraca z działem kadr.',
            'Negocjowanie stawek i koordynacja umów z dostawcami usług (kurierzy, catering, IT), redukując koszty operacyjne biura o 15%.',
            'Organizacja podróży służbowych zarządu, spotkań biznesowych oraz cyklicznych eventów integracyjnych.'
          ]
        },
        {
          company: 'InnoSoft sp. z o.o.',
          role: 'Recepcjonistka / Asystentka Biura',
          period: '2019 - 2021',
          description: [
            'Pierwsza linia kontaktu dla gości biznesowych oraz telefoniczna obsługa centrali.',
            'Zarządzanie kalendarzem sal konferencyjnych i dbanie o zaopatrzenie biura w artykuły spożywcze i biurowe.'
          ]
        }
      ],
      education: [
        {
          school: 'Uniwersytet Wrocławski',
          degree: 'Studia Magisterskie, Administracja publiczna',
          period: '2016 - 2018'
        },
        {
          school: 'Uniwersytet Wrocławski',
          degree: 'Studia Licencjackie, Administracja',
          period: '2013 - 2016'
        }
      ],
      skills: [
        { category: 'Narzędzia biurowe', items: ['MS Office (Excel, Word, PowerPoint)', 'Google Workspace (Docs, Sheets, Slides)', 'Slack', 'Trello'] },
        { category: 'Obsługa biura', items: ['Zarządzanie budżetem biura', 'Koordynacja kurierów i dostaw', 'Archiwizacja dokumentów', 'Event Planning'] },
        { category: 'Kompetencje miękkie', items: ['Wielozadaniowość', 'Doskonała komunikacja', 'Rozwiązywanie problemów', 'Wysoka kultura osobista'] }
      ],
      languages: [
        { name: 'Angielski', level: 'B2 (Średniozaawansowany wyższy)' },
        { name: 'Włoski', level: 'B1 (Średniozaawansowany)' }
      ],
      clause: 'Wyrażam zgodę na przetwarzanie moich danych osobowych dla potrzeb niezbędnych do realizacji procesu rekrutacji (zgodnie z ustawą z dnia 10 maja 2018 roku o ochronie danych osobowych (Dz. Ustaw z 2018 r. poz. 1000) oraz zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. w sprawie ochrony osób fizycznych w związku z przetwarzaniem danych osobowych i w sprawie swobodnego przepływu takich danych oraz uchylenia dyrektywy 95/46/WE (RODO)).'
    }
  }
};

// UI Themes Definition
type ThemeName = 'classic' | 'navy_two_column' | 'minimal' | 'bento';

interface ThemeConfig {
  name: string;
  label: string;
  primaryColor: string;
  fontClass: string;
}

const THEMES: Record<ThemeName, ThemeConfig> = {
  classic: {
    name: 'classic',
    label: 'Klasyczny Szary (Classic Slate)',
    primaryColor: '#334155',
    fontClass: 'font-sans'
  },
  navy_two_column: {
    name: 'navy_two_column',
    label: 'Dwukolumnowy Nowoczesny',
    primaryColor: '#0f172a',
    fontClass: 'font-sans'
  },
  minimal: {
    name: 'minimal',
    label: 'Szwajcarski Minimalistyczny',
    primaryColor: '#000000',
    fontClass: 'font-display'
  },
  bento: {
    name: 'bento',
    label: 'Nowoczesny Bento Tech',
    primaryColor: '#0f766e',
    fontClass: 'font-sans'
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'preview' | 'edit' | 'code'>('preview');
  const [selectedPreset, setSelectedPreset] = useState<string>('developer');
  const [selectedTheme, setSelectedTheme] = useState<ThemeName>('classic');
  const [cvData, setCvData] = useState<CVData>(JSON.parse(JSON.stringify(PRESETS.developer.data)));
  const [copied, setCopied] = useState<boolean>(false);

  // Synchronize cvData when preset changes
  useEffect(() => {
    setCvData(JSON.parse(JSON.stringify(PRESETS[selectedPreset].data)));
  }, [selectedPreset]);

  // Form handlers
  const handlePersonalChange = (field: keyof CVData, value: string) => {
    setCvData((prev) => ({ ...prev, [field]: value }));
  };

  const handleExperienceChange = (index: number, field: keyof Experience, value: any) => {
    setCvData((prev) => {
      const newExp = [...prev.experience];
      newExp[index] = { ...newExp[index], [field]: value };
      return { ...prev, experience: newExp };
    });
  };

  const addExperience = () => {
    setCvData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        { company: 'Nazwa Firmy', role: 'Stanowisko', period: 'Okres pracy', description: ['Zakres obowiązków i kluczowe osiągnięcia'] }
      ]
    }));
  };

  const removeExperience = (index: number) => {
    setCvData((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index)
    }));
  };

  const handleEducationChange = (index: number, field: keyof Education, value: string) => {
    setCvData((prev) => {
      const newEdu = [...prev.education];
      newEdu[index] = { ...newEdu[index], [field]: value };
      return { ...prev, education: newEdu };
    });
  };

  const addEducation = () => {
    setCvData((prev) => ({
      ...prev,
      education: [...prev.education, { school: 'Nazwa Uczelni / Szkoły', degree: 'Uzyskany tytuł / kierunek', period: 'Okres nauki' }]
    }));
  };

  const removeEducation = (index: number) => {
    setCvData((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  };

  const handleSkillChange = (categoryIndex: number, itemIndex: number, value: string) => {
    setCvData((prev) => {
      const newSkills = [...prev.skills];
      newSkills[categoryIndex].items[itemIndex] = value;
      return { ...prev, skills: newSkills };
    });
  };

  const handleSkillCategoryChange = (categoryIndex: number, value: string) => {
    setCvData((prev) => {
      const newSkills = [...prev.skills];
      newSkills[categoryIndex].category = value;
      return { ...prev, skills: newSkills };
    });
  };

  const addSkillCategory = () => {
    setCvData((prev) => ({
      ...prev,
      skills: [...prev.skills, { category: 'Kategoria umiejętności', items: ['Przykładowa umiejętność'] }]
    }));
  };

  const removeSkillCategory = (categoryIndex: number) => {
    setCvData((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== categoryIndex)
    }));
  };

  const addSkillToCategory = (categoryIndex: number) => {
    setCvData((prev) => {
      const newSkills = [...prev.skills];
      newSkills[categoryIndex].items.push('Nowa umiejętność');
      return { ...prev, skills: newSkills };
    });
  };

  const removeSkillFromCategory = (categoryIndex: number, itemIndex: number) => {
    setCvData((prev) => {
      const newSkills = [...prev.skills];
      newSkills[categoryIndex].items = newSkills[categoryIndex].items.filter((_, i) => i !== itemIndex);
      return { ...prev, skills: newSkills };
    });
  };

  const handleLanguageChange = (index: number, field: keyof Language, value: string) => {
    setCvData((prev) => {
      const newLanguages = [...prev.languages];
      newLanguages[index] = { ...newLanguages[index], [field]: value };
      return { ...prev, languages: newLanguages };
    });
  };

  const addLanguage = () => {
    setCvData((prev) => ({
      ...prev,
      languages: [...prev.languages, { name: 'Język obcy', level: 'Poziom (np. B2)' }]
    }));
  };

  const removeLanguage = (index: number) => {
    setCvData((prev) => ({
      ...prev,
      languages: prev.languages.filter((_, i) => i !== index)
    }));
  };

  // Helper to generate self-contained, printable CV HTML code
  const generateSingleFileHTML = (data: CVData, theme: ThemeName): string => {
    const isClassic = theme === 'classic';
    const isNavy = theme === 'navy_two_column';
    const isMinimal = theme === 'minimal';
    const isBento = theme === 'bento';

    let embeddedCSS = `
      :root {
        --primary-color: ${THEMES[theme].primaryColor};
        --text-dark: #0f172a;
        --text-muted: #475569;
        --text-light: #64748b;
        --bg-main: #f8fafc;
        --bg-white: #ffffff;
        --border-light: #e2e8f0;
      }
      
      * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }

      body {
        font-family: ${isMinimal ? "'Space Grotesk', system-ui, sans-serif" : "'Inter', system-ui, sans-serif"};
        color: var(--text-dark);
        background-color: var(--bg-main);
        line-height: 1.5;
        padding: 30px 15px;
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }

      .a4-page {
        background-color: var(--bg-white);
        width: 100%;
        max-width: 800px;
        min-height: 1120px;
        padding: 40px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
        border-radius: 8px;
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }

      /* Grid elements and icons styling */
      .icon-text-group {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        color: var(--text-muted);
      }

      .icon-svg {
        width: 14px;
        height: 14px;
        stroke: var(--primary-color);
        stroke-width: 2px;
        fill: none;
      }

      a {
        color: var(--text-muted);
        text-decoration: none;
      }
      a:hover {
        color: var(--primary-color);
        text-decoration: underline;
      }

      .section-title {
        font-size: 16px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--primary-color);
        border-bottom: 2px solid ${isMinimal ? '#000000' : 'var(--border-light)'};
        padding-bottom: 6px;
        margin-bottom: 15px;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .timeline-item {
        margin-bottom: 16px;
      }
      .timeline-item:last-child {
        margin-bottom: 0;
      }
      .timeline-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        flex-wrap: wrap;
        margin-bottom: 4px;
      }
      .timeline-title {
        font-weight: 600;
        font-size: 14px;
        color: var(--text-dark);
      }
      .timeline-meta {
        font-size: 13px;
        font-weight: 500;
        color: var(--primary-color);
      }
      .timeline-period {
        font-size: 12px;
        color: var(--text-light);
        background-color: var(--bg-main);
        padding: 2px 8px;
        border-radius: 4px;
        font-weight: 500;
      }

      .timeline-desc {
        font-size: 13px;
        color: var(--text-muted);
        padding-left: 15px;
        margin-top: 4px;
      }
      .timeline-desc li {
        margin-bottom: 3px;
      }

      /* Theme-specific Overrides */
    `;

    if (isClassic) {
      embeddedCSS += `
        .header-classic {
          text-align: center;
          margin-bottom: 25px;
          border-bottom: 3px double var(--border-light);
          padding-bottom: 20px;
        }
        .header-classic h1 {
          font-size: 28px;
          font-weight: 800;
          color: var(--primary-color);
          letter-spacing: -0.02em;
          margin-bottom: 4px;
        }
        .header-classic .subtitle {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-light);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 12px;
        }
        .contact-grid-classic {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 15px;
        }
        .content-layout-classic {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 30px;
        }
      `;
    } else if (isNavy) {
      embeddedCSS += `
        .a4-page {
          padding: 0;
          flex-direction: row;
          overflow: hidden;
        }
        .sidebar-navy {
          width: 32%;
          background-color: #f8fafc;
          color: #334155;
          padding: 30px 20px;
          display: flex;
          flex-direction: column;
          gap: 24px;
          border-right: 1px solid #cbd5e1;
        }
        .sidebar-navy .section-title {
          color: #0f172a;
          border-bottom: 1px solid #cbd5e1;
        }
        .sidebar-navy .icon-text-group {
          color: #475569;
        }
        .sidebar-navy .icon-svg {
          stroke: #0284c7;
        }
        .sidebar-navy .timeline-title {
          color: #0f172a;
        }
        .sidebar-navy .timeline-meta {
          color: #0284c7;
        }
        .sidebar-navy .timeline-period {
          background-color: #f1f5f9;
          color: #64748b;
        }
        .main-navy {
          width: 68%;
          padding: 35px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 20px;
        }
        .header-navy {
          margin-bottom: 10px;
        }
        .header-navy h1 {
          font-size: 28px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.02em;
        }
        .header-navy .subtitle {
          font-size: 14px;
          color: #38bdf8;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-top: 2px;
        }
        .contact-grid-navy {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
      `;
    } else if (isMinimal) {
      embeddedCSS += `
        .a4-page {
          padding: 50px;
        }
        .header-minimal {
          margin-bottom: 30px;
          border-bottom: 2px solid #000;
          padding-bottom: 15px;
        }
        .header-minimal h1 {
          font-size: 32px;
          font-weight: 800;
          letter-spacing: -0.03em;
          text-transform: uppercase;
        }
        .header-minimal .subtitle {
          font-size: 15px;
          font-weight: 600;
          color: #000;
          text-transform: uppercase;
          margin-top: 4px;
        }
        .contact-grid-minimal {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 10px;
          margin-top: 15px;
          font-family: monospace;
          font-size: 12px;
        }
        .content-layout-minimal {
          display: flex;
          flex-direction: column;
          gap: 25px;
        }
        .minimal-two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
        }
        .skills-tag-container {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .skills-tag {
          font-family: monospace;
          font-size: 11px;
          border: 1px solid #000;
          padding: 2px 6px;
        }
      `;
    } else if (isBento) {
      embeddedCSS += `
        .a4-page {
          background-color: #fafaf9;
          padding: 30px;
          gap: 15px;
        }
        .header-bento {
          background: white;
          border: 1px solid var(--border-light);
          padding: 24px;
          border-radius: 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
        }
        .header-bento h1 {
          font-size: 26px;
          font-weight: 800;
          color: #1c1917;
          letter-spacing: -0.02em;
        }
        .header-bento .subtitle {
          font-size: 13px;
          color: var(--primary-color);
          font-weight: 600;
          text-transform: uppercase;
        }
        .contact-grid-bento {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }
        .bento-grid {
          display: grid;
          grid-template-columns: 3fr 2fr;
          gap: 15px;
        }
        .bento-card {
          background: white;
          border: 1px solid var(--border-light);
          padding: 20px;
          border-radius: 12px;
        }
        .bento-full {
          grid-column: span 2;
        }
        .skills-bento-badge {
          background-color: #f5f5f4;
          color: #44403c;
          font-size: 11px;
          font-weight: 500;
          padding: 3px 8px;
          border-radius: 6px;
          display: inline-block;
          margin-right: 4px;
          margin-bottom: 6px;
        }
      `;
    }

    embeddedCSS += `
      /* Skill Pills Default Style */
      .skill-pill {
        display: inline-block;
        background-color: var(--bg-main);
        color: var(--text-muted);
        font-size: 11px;
        font-weight: 500;
        padding: 3px 8px;
        border-radius: 4px;
        margin-right: 4px;
        margin-bottom: 6px;
        border: 1px solid var(--border-light);
      }

      .skills-sec-item {
        margin-bottom: 12px;
      }
      .skills-sec-title {
        font-size: 12px;
        font-weight: 700;
        color: var(--text-dark);
        margin-bottom: 6px;
        text-transform: uppercase;
        letter-spacing: 0.02em;
      }

      .clause-footer {
        font-size: 9px;
        color: var(--text-light);
        text-align: justify;
        line-height: 1.4;
        border-top: 1px solid var(--border-light);
        padding-top: 12px;
        margin-top: 30px;
      }

      /* Print Overrides */
      @media print {
        body {
          background: white !important;
          color: black !important;
          padding: 0 !important;
          margin: 0 !important;
        }
        .a4-page {
          width: 210mm;
          height: 297mm;
          padding: ${isMinimal ? '15mm' : (isNavy ? '0' : '15mm')};
          box-shadow: none !important;
          border-radius: 0 !important;
          border: none !important;
          margin: 0 !important;
          page-break-after: avoid;
        }
        /* Ensure no page breaks inside job block */
        .timeline-item {
          page-break-inside: avoid;
          break-inside: avoid;
        }
        .clause-footer {
          position: absolute;
          bottom: ${isNavy ? '25px' : '30px'};
          left: ${isNavy ? '30px' : '40px'};
          right: ${isNavy ? '30px' : '40px'};
          margin-top: 0;
        }
      }

      @media (max-width: 768px) {
        body {
          padding: 10px;
        }
        .a4-page {
          min-height: auto;
          padding: 20px;
          flex-direction: column !important;
        }
        .sidebar-navy, .main-navy {
          width: 100% !important;
          padding: 15px !important;
        }
        .content-layout-classic, .minimal-two-col, .bento-grid {
          grid-template-columns: 1fr !important;
        }
        .bento-full {
          grid-column: span 1 !important;
        }
      }
    `;

    // SVG Icons definitions embedded as strings to guarantee self-containment
    const briefSvg = `<svg class="icon-svg" viewBox="0 0 24 24"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`;
    const gradSvg = `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M6 18.8V14.1l-4-1.8v6.5C2 19.8 3.8 21 6 21s4-1.2 4-2.2v-6.5l-4 1.8z"/></svg>`;
    const codeSvg = `<svg class="icon-svg" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`;
    const globeSvg = `<svg class="icon-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`;
    const mailSvg = `<svg class="icon-svg" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`;
    const phoneSvg = `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
    const mapSvg = `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;
    const linkedinSvg = `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`;
    const githubSvg = `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/></svg>`;

    // Rendered layouts based on selected theme
    let pageContentHTML = '';

    if (isClassic) {
      pageContentHTML = `
        <div class="a4-page">
          <div>
            <header class="header-classic">
              ${data.photo ? `
                <div style="display: flex; justify-content: center; margin-bottom: 15px;">
                  <img src="${data.photo}" alt="${data.name}" style="width: 90px; height: 90px; border-radius: 50%; object-fit: cover; border: 3px solid var(--primary-color); box-shadow: 0 4px 10px rgba(0,0,0,0.05);" />
                </div>
              ` : ''}
              <h1>${data.name}</h1>
              <div class="subtitle">${data.title}</div>
              <div class="contact-grid-classic">
                ${data.email ? `<span class="icon-text-group">${mailSvg}<a href="mailto:${data.email}">${data.email}</a></span>` : ''}
                ${data.phone ? `<span class="icon-text-group">${phoneSvg}${data.phone}</span>` : ''}
                ${data.location ? `<span class="icon-text-group">${mapSvg}${data.location}</span>` : ''}
                ${data.linkedin ? `<span class="icon-text-group">${linkedinSvg}<a href="https://${data.linkedin}" target="_blank">LinkedIn</a></span>` : ''}
                ${data.github ? `<span class="icon-text-group">${githubSvg}<a href="https://${data.github}" target="_blank">GitHub</a></span>` : ''}
                ${data.website ? `<span class="icon-text-group">${globeSvg}<a href="https://${data.website}" target="_blank">${data.website}</a></span>` : ''}
              </div>
            </header>

            <div class="content-layout-classic">
              <!-- Left: Summary & Experience -->
              <div>
                ${data.summary ? `
                  <section style="margin-bottom: 25px;">
                    <h2 class="section-title">Profil Zawodowy</h2>
                    <p style="font-size: 13px; color: var(--text-muted); text-align: justify;">${data.summary}</p>
                  </section>
                ` : ''}

                <section>
                  <h2 class="section-title">${briefSvg} Doświadczenie Zawodowe</h2>
                  ${data.experience.map(exp => `
                    <div class="timeline-item">
                      <div class="timeline-header">
                        <div>
                          <span class="timeline-title">${exp.role}</span>
                          <span class="timeline-meta"> &middot; ${exp.company}</span>
                        </div>
                        <span class="timeline-period">${exp.period}</span>
                      </div>
                      <ul class="timeline-desc">
                        ${exp.description.map(desc => `<li>${desc}</li>`).join('')}
                      </ul>
                    </div>
                  `).join('')}
                </section>
              </div>

              <!-- Right: Skills, Languages, Education -->
              <div>
                <section style="margin-bottom: 25px;">
                  <h2 class="section-title">${codeSvg} Umiejętności</h2>
                  ${data.skills.map(skill => `
                    <div class="skills-sec-item">
                      <div class="skills-sec-title">${skill.category}</div>
                      <div>
                        ${skill.items.map(item => `<span class="skill-pill">${item}</span>`).join('')}
                      </div>
                    </div>
                  `).join('')}
                </section>

                ${data.languages.length > 0 ? `
                  <section style="margin-bottom: 25px;">
                    <h2 class="section-title">${globeSvg} Języki</h2>
                    ${data.languages.map(lang => `
                      <div style="display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 5px;">
                        <span style="font-weight: 600; color: var(--text-dark);">${lang.name}</span>
                        <span style="color: var(--primary-color); font-weight: 500;">${lang.level}</span>
                      </div>
                    `).join('')}
                  </section>
                ` : ''}

                <section>
                  <h2 class="section-title">${gradSvg} Wykształcenie</h2>
                  ${data.education.map(edu => `
                    <div class="timeline-item">
                      <div class="timeline-title" style="font-size: 13px;">${edu.school}</div>
                      <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 2px;">${edu.degree}</div>
                      <div style="font-size: 11px; color: var(--text-light); font-weight: 500;">${edu.period}</div>
                    </div>
                  `).join('')}
                </section>
              </div>
            </div>
          </div>

          <footer class="clause-footer">
            ${data.clause}
          </footer>
        </div>
      `;
    } else if (isNavy) {
      pageContentHTML = `
        <div class="a4-page">
          <!-- Sidebar -->
          <div class="sidebar-navy">
            ${data.photo ? `
              <div style="display: flex; justify-content: center; margin-bottom: 20px;">
                <img src="${data.photo}" alt="${data.name}" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 3px solid #cbd5e1; box-shadow: 0 4px 10px rgba(0,0,0,0.05);" />
              </div>
            ` : ''}
            <div>
              <div class="contact-grid-navy">
                <div style="font-size: 18px; font-weight: 700; margin-bottom: 10px; color: #0f172a; letter-spacing: 0.05em; text-transform: uppercase;">Dane Osobowe</div>
                ${data.email ? `<span class="icon-text-group">${mailSvg}<a href="mailto:${data.email}" style="color: #475569;">${data.email}</a></span>` : ''}
                ${data.phone ? `<span class="icon-text-group">${phoneSvg}<span style="color: #475569;">${data.phone}</span></span>` : ''}
                ${data.location ? `<span class="icon-text-group">${mapSvg}<span style="color: #475569;">${data.location}</span></span>` : ''}
                ${data.linkedin ? `<span class="icon-text-group">${linkedinSvg}<a href="https://${data.linkedin}" target="_blank" style="color: #475569;">LinkedIn</a></span>` : ''}
                ${data.github ? `<span class="icon-text-group">${githubSvg}<a href="https://${data.github}" target="_blank" style="color: #475569;">GitHub</a></span>` : ''}
                ${data.website ? `<span class="icon-text-group">${globeSvg}<a href="https://${data.website}" target="_blank" style="color: #475569;">${data.website}</a></span>` : ''}
              </div>
            </div>

            <div>
              <h2 class="section-title">${codeSvg} Umiejętności</h2>
              ${data.skills.map(skill => `
                <div style="margin-bottom: 12px;">
                  <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: #475569; margin-bottom: 4px;">${skill.category}</div>
                  <div style="display: flex; flex-wrap: wrap; gap: 4px;">
                    ${skill.items.map(item => `<span class="skill-pill" style="background-color: #ffffff; border-color: #cbd5e1; color: #334155; font-size: 10px; padding: 2px 6px; margin: 0;">${item}</span>`).join('')}
                  </div>
                </div>
              `).join('')}
            </div>

            ${data.languages.length > 0 ? `
              <div>
                <h2 class="section-title">${globeSvg} Języki</h2>
                ${data.languages.map(lang => `
                  <div style="display: flex; flex-direction: column; font-size: 12px; margin-bottom: 8px;">
                    <span style="font-weight: 600; color: #1e293b;">${lang.name}</span>
                    <span style="color: #0284c7; font-size: 11px;">${lang.level}</span>
                  </div>
                `).join('')}
              </div>
            ` : ''}

            <div>
              <h2 class="section-title">${gradSvg} Wykształcenie</h2>
              ${data.education.map(edu => `
                <div style="margin-bottom: 12px; font-size: 12px;">
                  <div style="font-weight: 600; color: #1e293b;">${edu.school}</div>
                  <div style="color: #475569; font-size: 11px;">${edu.degree}</div>
                  <div style="color: #64748b; font-size: 10px; margin-top: 2px;">${edu.period}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Main Content -->
          <div class="main-navy">
            <div>
              <header class="header-navy">
                <h1>${data.name}</h1>
                <div class="subtitle">${data.title}</div>
              </header>

              ${data.summary ? `
                <section style="margin-bottom: 25px;">
                  <h2 class="section-title" style="color: #0f172a;">Profil Zawodowy</h2>
                  <p style="font-size: 13px; color: var(--text-muted); text-align: justify; line-height: 1.6;">${data.summary}</p>
                </section>
              ` : ''}

              <section>
                <h2 class="section-title" style="color: #0f172a;">${briefSvg} Doświadczenie Zawodowe</h2>
                ${data.experience.map(exp => `
                  <div class="timeline-item">
                    <div class="timeline-header">
                      <div>
                        <span class="timeline-title">${exp.role}</span>
                        <span class="timeline-meta"> &middot; ${exp.company}</span>
                      </div>
                      <span class="timeline-period">${exp.period}</span>
                    </div>
                    <ul class="timeline-desc">
                      ${exp.description.map(desc => `<li>${desc}</li>`).join('')}
                    </ul>
                  </div>
                `).join('')}
              </section>
            </div>

            <footer class="clause-footer">
              ${data.clause}
            </footer>
          </div>
        </div>
      `;
    } else if (isMinimal) {
      pageContentHTML = `
        <div class="a4-page">
          <div>
            <header class="header-minimal" style="display: flex; justify-content: space-between; align-items: flex-start; gap: 20px;">
              <div style="flex-grow: 1;">
                <h1>${data.name}</h1>
                <div class="subtitle">${data.title}</div>
                
                <div class="contact-grid-minimal">
                  ${data.email ? `<div>EMAIL: <a href="mailto:${data.email}">${data.email}</a></div>` : ''}
                  ${data.phone ? `<div>TEL: ${data.phone}</div>` : ''}
                  ${data.location ? `<div>LOKALIZACJA: ${data.location}</div>` : ''}
                  ${data.linkedin ? `<div>LINKEDIN: <a href="https://${data.linkedin}">${data.linkedin}</a></div>` : ''}
                  ${data.github ? `<div>GITHUB: <a href="https://${data.github}">${data.github}</a></div>` : ''}
                  ${data.website ? `<div>WEB: <a href="https://${data.website}">${data.website}</a></div>` : ''}
                </div>
              </div>
              ${data.photo ? `
                <img src="${data.photo}" alt="${data.name}" style="width: 85px; height: 85px; object-fit: cover; border: 2.5px solid #000; border-radius: 4px; flex-shrink: 0;" />
              ` : ''}
            </header>

            <div class="content-layout-minimal">
              ${data.summary ? `
                <section style="margin-bottom: 10px;">
                  <h2 class="section-title">O Mnie</h2>
                  <p style="font-size: 13px; text-align: justify; color: #000;">${data.summary}</p>
                </section>
              ` : ''}

              <section>
                <h2 class="section-title">Doświadczenie zawodowe</h2>
                ${data.experience.map(exp => `
                  <div class="timeline-item" style="margin-bottom: 20px;">
                    <div class="timeline-header" style="border-bottom: 1px dashed #000; padding-bottom: 3px; margin-bottom: 5px;">
                      <span class="timeline-title" style="font-weight: 700; text-transform: uppercase;">${exp.role} / ${exp.company}</span>
                      <span style="font-family: monospace; font-size: 12px;">${exp.period}</span>
                    </div>
                    <ul style="font-size: 13px; color: #333; padding-left: 15px;">
                      ${exp.description.map(desc => `<li style="margin-bottom: 2px;">${desc}</li>`).join('')}
                    </ul>
                  </div>
                `).join('')}
              </section>

              <div class="minimal-two-col">
                <section>
                  <h2 class="section-title">Wykształcenie</h2>
                  ${data.education.map(edu => `
                    <div style="margin-bottom: 12px;">
                      <div style="font-weight: 700; font-size: 13px;">${edu.school}</div>
                      <div style="font-size: 12px; color: #333;">${edu.degree}</div>
                      <div style="font-family: monospace; font-size: 11px; margin-top: 2px; color: #555;">${edu.period}</div>
                    </div>
                  `).join('')}
                </section>

                <section>
                  <h2 class="section-title">Umiejętności & Języki</h2>
                  ${data.skills.map(skill => `
                    <div style="margin-bottom: 10px;">
                      <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; margin-bottom: 4px; font-family: monospace;">${skill.category}:</div>
                      <div class="skills-tag-container">
                        ${skill.items.map(item => `<span class="skills-tag">${item}</span>`).join('')}
                      </div>
                    </div>
                  `).join('')}

                  ${data.languages.length > 0 ? `
                    <div style="margin-top: 15px; border-top: 1px solid #000; padding-top: 10px;">
                      <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; margin-bottom: 4px; font-family: monospace;">Języki obce:</div>
                      ${data.languages.map(lang => `
                        <div style="font-size: 12px; display: flex; justify-content: space-between;">
                          <span>${lang.name}</span>
                          <span style="font-family: monospace;">${lang.level}</span>
                        </div>
                      `).join('')}
                    </div>
                  ` : ''}
                </section>
              </div>
            </div>
          </div>

          <footer class="clause-footer" style="border-top: 1px solid #000;">
            ${data.clause}
          </footer>
        </div>
      `;
    } else if (isBento) {
      pageContentHTML = `
        <div class="a4-page">
          <div>
            <!-- Bento Header -->
            <header class="header-bento">
              <div style="display: flex; align-items: center; gap: 15px;">
                ${data.photo ? `
                  <img src="${data.photo}" alt="${data.name}" style="width: 65px; height: 65px; border-radius: 10px; object-fit: cover; border: 1px solid var(--border-light); flex-shrink: 0;" />
                ` : ''}
                <div>
                  <h1 style="margin: 0;">${data.name}</h1>
                  <div class="subtitle">${data.title}</div>
                </div>
              </div>
              <div class="contact-grid-bento">
                ${data.email ? `<span class="icon-text-group">${mailSvg}<a href="mailto:${data.email}">${data.email}</a></span>` : ''}
                ${data.phone ? `<span class="icon-text-group">${phoneSvg}${data.phone}</span>` : ''}
                ${data.location ? `<span class="icon-text-group">${mapSvg}${data.location}</span>` : ''}
                ${data.linkedin ? `<span class="icon-text-group">${linkedinSvg}<a href="https://${data.linkedin}" target="_blank">LinkedIn</a></span>` : ''}
              </div>
            </header>

            <div class="bento-grid" style="margin-top: 15px;">
              <!-- Left side: Summary + Experience -->
              <div style="display: flex; flex-direction: column; gap: 15px;">
                ${data.summary ? `
                  <div class="bento-card">
                    <h2 class="section-title">O Mnie</h2>
                    <p style="font-size: 13px; color: var(--text-muted); line-height: 1.5; text-align: justify; margin: 0;">${data.summary}</p>
                  </div>
                ` : ''}

                <div class="bento-card" style="flex-grow: 1;">
                  <h2 class="section-title">${briefSvg} Doświadczenie zawodowe</h2>
                  ${data.experience.map(exp => `
                    <div class="timeline-item">
                      <div class="timeline-header">
                        <div>
                          <span class="timeline-title">${exp.role}</span>
                          <span style="font-size: 12px; color: var(--text-light);"> @ ${exp.company}</span>
                        </div>
                        <span class="timeline-period" style="font-size: 11px; padding: 1px 6px;">${exp.period}</span>
                      </div>
                      <ul class="timeline-desc" style="font-size: 12.5px; margin-top: 3px;">
                        ${exp.description.map(desc => `<li>${desc}</li>`).join('')}
                      </ul>
                    </div>
                  `).join('')}
                </div>
              </div>

              <!-- Right side: Education + Skills -->
              <div style="display: flex; flex-direction: column; gap: 15px;">
                <div class="bento-card">
                  <h2 class="section-title">${codeSvg} Kompetencje</h2>
                  ${data.skills.map(skill => `
                    <div style="margin-bottom: 8px;">
                      <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--primary-color); margin-bottom: 3px;">${skill.category}</div>
                      <div>
                        ${skill.items.map(item => `<span class="skills-bento-badge">${item}</span>`).join('')}
                      </div>
                    </div>
                  `).join('')}
                </div>

                <div class="bento-card">
                  <h2 class="section-title">${gradSvg} Wykształcenie</h2>
                  ${data.education.map(edu => `
                    <div style="margin-bottom: 10px; font-size: 12px;">
                      <div style="font-weight: 700; color: var(--text-dark);">${edu.school}</div>
                      <div style="color: var(--text-muted); font-size: 11px;">${edu.degree}</div>
                      <div style="color: var(--text-light); font-size: 11px; font-weight: 500; margin-top: 1px;">${edu.period}</div>
                    </div>
                  `).join('')}
                </div>

                ${data.languages.length > 0 ? `
                  <div class="bento-card">
                    <h2 class="section-title">${globeSvg} Języki</h2>
                    ${data.languages.map(lang => `
                      <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 4px;">
                        <span style="font-weight: 600; color: var(--text-dark);">${lang.name}</span>
                        <span style="color: var(--primary-color); font-weight: 500;">${lang.level}</span>
                      </div>
                    `).join('')}
                  </div>
                ` : ''}
              </div>
            </div>
          </div>

          <footer class="clause-footer" style="margin-top: 20px;">
            ${data.clause}
          </footer>
        </div>
      `;
    }

    return `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CV - ${data.name} - ${data.title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
  <style>
    ${embeddedCSS}
  </style>
</head>
<body>
  ${pageContentHTML}
</body>
</html>`;
  };

  // Triggers native window printing
  const handlePrint = () => {
    window.print();
  };

  // Triggers browser download of self-contained HTML
  const handleDownload = () => {
    const htmlContent = generateSingleFileHTML(cvData, selectedTheme);
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CV_${cvData.name.replace(/\s+/g, '_')}_${selectedTheme}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Copy html string to clipboard
  const handleCopyCode = () => {
    const htmlContent = generateSingleFileHTML(cvData, selectedTheme);
    navigator.clipboard.writeText(htmlContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans no-print">
      {/* Header Bar */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 px-4 py-3 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-tr from-sky-500 to-indigo-600 rounded-xl text-white shadow-lg shadow-sky-500/10">
            <FileText className="w-6 h-6" id="app-logo-icon" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Generator i Szablon CV HTML
            </h1>
            <p className="text-xs text-slate-400">
              Szkicowe CV z przejrzystym układem • Czysty HTML & CSS w 1 pliku
            </p>
          </div>
        </div>

        {/* Toolbar Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Preset Selector */}
          <div className="flex items-center gap-1.5 bg-slate-800/80 border border-slate-700/60 rounded-lg px-2 py-1">
            <span className="text-xs text-slate-400 font-medium">Profil:</span>
            <select
              value={selectedPreset}
              onChange={(e) => setSelectedPreset(e.target.value)}
              className="bg-transparent text-xs text-sky-400 focus:outline-none cursor-pointer font-semibold pr-1"
            >
              {Object.entries(PRESETS).map(([key, value]) => (
                <option key={key} value={key} className="bg-slate-800 text-slate-100">
                  {value.icon} {value.label}
                </option>
              ))}
            </select>
          </div>

          {/* Theme Selector */}
          <div className="flex items-center gap-1.5 bg-slate-800/80 border border-slate-700/60 rounded-lg px-2 py-1">
            <span className="text-xs text-slate-400 font-medium">Styl:</span>
            <select
              value={selectedTheme}
              onChange={(e) => setSelectedTheme(e.target.value as ThemeName)}
              className="bg-transparent text-xs text-indigo-400 focus:outline-none cursor-pointer font-semibold pr-1"
            >
              {Object.entries(THEMES).map(([key, value]) => (
                <option key={key} value={key} className="bg-slate-800 text-slate-100">
                  {value.label}
                </option>
              ))}
            </select>
          </div>

          {/* Action Buttons */}
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg border border-slate-700 transition"
            title="Drukuj do PDF lub na papierze"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Drukuj / PDF</span>
          </button>

          <button
            onClick={handleCopyCode}
            className="flex items-center gap-1.5 text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg transition font-medium"
            title="Skopiuj cały kod HTML i CSS w 1 pliku"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Skopiowano!' : 'Skopiuj Kod'}</span>
          </button>

          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 text-xs bg-sky-600 hover:bg-sky-500 text-white px-3 py-1.5 rounded-lg transition font-medium"
            title="Pobierz gotowy pojedynczy plik .html"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Pobierz plik HTML</span>
          </button>
        </div>
      </header>

      {/* Main Workspace Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden h-[calc(100vh-65px)]">
        
        {/* Left Column: Form Editor & Controls */}
        <div className="lg:col-span-5 xl:col-span-4 bg-slate-950 border-r border-slate-800 flex flex-col h-full overflow-y-auto">
          
          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-800 bg-slate-900/50 sticky top-0 z-10 backdrop-blur-sm">
            <button
              onClick={() => setActiveTab('preview')}
              className={`flex-1 py-3 text-sm font-medium transition flex items-center justify-center gap-2 border-b-2 ${
                activeTab === 'preview'
                  ? 'border-sky-500 text-sky-400 bg-sky-950/20'
                  : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
              }`}
            >
              <Eye className="w-4 h-4" />
              Podgląd CV
            </button>
            <button
              onClick={() => setActiveTab('edit')}
              className={`flex-1 py-3 text-sm font-medium transition flex items-center justify-center gap-2 border-b-2 ${
                activeTab === 'edit'
                  ? 'border-sky-500 text-sky-400 bg-sky-950/20'
                  : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
              }`}
            >
              <Edit className="w-4 h-4" />
              Edytor Formularza
            </button>
            <button
              onClick={() => setActiveTab('code')}
              className={`flex-1 py-3 text-sm font-medium transition flex items-center justify-center gap-2 border-b-2 ${
                activeTab === 'code'
                  ? 'border-sky-500 text-sky-400 bg-sky-950/20'
                  : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
              }`}
            >
              <FileCode className="w-4 h-4" />
              Kod HTML/CSS
            </button>
          </div>

          <div className="p-4 sm:p-6 space-y-6 flex-1">
            
            {/* INSTRUCTIONS MINI CARD */}
            <div className="p-3 bg-slate-900/50 rounded-xl border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
              <div>
                Możesz edytować to CV bezpośrednio za pomocą formularza w zakładce <strong>Edytor</strong> lub wybierając gotowy profil powyżej. Czysty, samodzielny kod HTML+CSS gotowy do skopiowania/zapisu znajdziesz w zakładce <strong>Kod HTML/CSS</strong>.
              </div>
            </div>

            {/* TAB CONTENT: FORM EDITOR */}
            {activeTab === 'edit' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* 1. Personal details */}
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2 border-b border-slate-800 pb-2">
                    <User className="w-4 h-4 text-sky-400" />
                    Dane Osobowe
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Profile Photo Upload */}
                    <div className="sm:col-span-2 bg-slate-950/40 p-4 rounded-xl border border-slate-800/80 space-y-3">
                      <label className="block text-xs font-medium text-slate-400">Zdjęcie Profilowe</label>
                      <div className="flex flex-col sm:flex-row items-center gap-4">
                        {/* Current Photo Preview */}
                        {cvData.photo ? (
                          <div className="relative group w-20 h-20 rounded-lg overflow-hidden border border-slate-800 bg-slate-900 flex-shrink-0">
                            <img src={cvData.photo} alt="Podgląd" className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={() => handlePersonalChange('photo', '')}
                              className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-xs text-rose-400 font-semibold"
                            >
                              <Trash2 className="w-4 h-4 mr-1" /> Usuń
                            </button>
                          </div>
                        ) : (
                          <div className="w-20 h-20 rounded-lg border border-dashed border-slate-800 bg-slate-900/40 flex items-center justify-center text-slate-600 flex-shrink-0">
                            <User className="w-8 h-8" />
                          </div>
                        )}

                        {/* Drag & Drop Upload Zone */}
                        <div
                          onDragOver={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                          }}
                          onDrop={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            const file = e.dataTransfer.files?.[0];
                            if (file && file.type.startsWith('image/')) {
                              const reader = new FileReader();
                              reader.onload = (event) => {
                                if (event.target?.result) {
                                  handlePersonalChange('photo', event.target.result as string);
                                }
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                          className="flex-1 w-full h-20 border border-dashed border-slate-800 hover:border-slate-700 bg-slate-900/20 hover:bg-slate-900/40 rounded-lg flex flex-col items-center justify-center p-2 text-center cursor-pointer relative transition"
                        >
                          <input
                            type="file"
                            accept="image/*"
                            id="profile-photo-input"
                            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onload = (event) => {
                                  if (event.target?.result) {
                                    handlePersonalChange('photo', event.target.result as string);
                                  }
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                          <span className="text-xs font-semibold text-sky-400 mb-0.5 flex items-center gap-1.5 justify-center">
                            <Upload className="w-3.5 h-3.5" /> Kliknij lub przeciągnij zdjęcie
                          </span>
                          <span className="text-[10px] text-slate-500">
                            Wspierane formaty: JPG, PNG, WEBP, SVG (maks. 2MB)
                          </span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">Imię i Nazwisko</label>
                      <input
                        type="text"
                        value={cvData.name}
                        onChange={(e) => handlePersonalChange('name', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">Stanowisko / Tytuł</label>
                      <input
                        type="text"
                        value={cvData.title}
                        onChange={(e) => handlePersonalChange('title', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">E-mail</label>
                      <input
                        type="email"
                        value={cvData.email}
                        onChange={(e) => handlePersonalChange('email', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">Telefon</label>
                      <input
                        type="text"
                        value={cvData.phone}
                        onChange={(e) => handlePersonalChange('phone', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">Lokalizacja</label>
                      <input
                        type="text"
                        value={cvData.location}
                        onChange={(e) => handlePersonalChange('location', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">LinkedIn</label>
                      <input
                        type="text"
                        value={cvData.linkedin}
                        onChange={(e) => handlePersonalChange('linkedin', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">GitHub</label>
                      <input
                        type="text"
                        value={cvData.github}
                        onChange={(e) => handlePersonalChange('github', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">Strona WWW / Portfolio</label>
                      <input
                        type="text"
                        value={cvData.website}
                        onChange={(e) => handlePersonalChange('website', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Summary */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-200 border-b border-slate-800 pb-2">
                    Profil Zawodowy (O mnie)
                  </h3>
                  <div>
                    <textarea
                      value={cvData.summary}
                      onChange={(e) => handlePersonalChange('summary', e.target.value)}
                      rows={4}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500 resize-none"
                    />
                  </div>
                </div>

                {/* 3. Experience */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-sky-400" />
                      Doświadczenie Zawodowe
                    </h3>
                    <button
                      onClick={addExperience}
                      className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1 font-semibold"
                    >
                      <Plus className="w-3.5 h-3.5" /> Dodaj
                    </button>
                  </div>

                  {cvData.experience.map((exp, index) => (
                    <div key={index} className="p-3 bg-slate-900/40 border border-slate-800/80 rounded-xl space-y-3 relative group">
                      <button
                        onClick={() => removeExperience(index)}
                        className="absolute top-3 right-3 text-slate-500 hover:text-red-400 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div>
                        <label className="block text-[10px] font-medium text-slate-500 uppercase">Firma / Pracodawca</label>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) => handleExperienceChange(index, 'company', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 mt-1"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-medium text-slate-500 uppercase">Stanowisko</label>
                          <input
                            type="text"
                            value={exp.role}
                            onChange={(e) => handleExperienceChange(index, 'role', e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 mt-1"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-medium text-slate-500 uppercase">Okres (np. 2021 - 2023)</label>
                          <input
                            type="text"
                            value={exp.period}
                            onChange={(e) => handleExperienceChange(index, 'period', e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 mt-1"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-medium text-slate-500 uppercase">Obowiązki (1 na linijkę)</label>
                        <textarea
                          value={exp.description.join('\n')}
                          onChange={(e) => handleExperienceChange(index, 'description', e.target.value.split('\n'))}
                          rows={3}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500 mt-1 resize-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* 4. Education */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-indigo-400" />
                      Wykształcenie
                    </h3>
                    <button
                      onClick={addEducation}
                      className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-semibold"
                    >
                      <Plus className="w-3.5 h-3.5" /> Dodaj
                    </button>
                  </div>

                  {cvData.education.map((edu, index) => (
                    <div key={index} className="p-3 bg-slate-900/40 border border-slate-800/80 rounded-xl space-y-3 relative">
                      <button
                        onClick={() => removeEducation(index)}
                        className="absolute top-3 right-3 text-slate-500 hover:text-red-400 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div>
                        <label className="block text-[10px] font-medium text-slate-500 uppercase">Uczelnia / Szkoła</label>
                        <input
                          type="text"
                          value={edu.school}
                          onChange={(e) => handleEducationChange(index, 'school', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-medium text-slate-500 uppercase">Kierunek / Stopień</label>
                          <input
                            type="text"
                            value={edu.degree}
                            onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-medium text-slate-500 uppercase">Lata nauki</label>
                          <input
                            type="text"
                            value={edu.period}
                            onChange={(e) => handleEducationChange(index, 'period', e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 5. Technical Skills */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-emerald-400" />
                      Umiejętności Techniczne
                    </h3>
                    <button
                      onClick={addSkillCategory}
                      className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-semibold"
                    >
                      <Plus className="w-3.5 h-3.5" /> Dodaj Grupę
                    </button>
                  </div>

                  {cvData.skills.map((categoryBlock, catIndex) => (
                    <div key={catIndex} className="p-3 bg-slate-900/40 border border-slate-800/80 rounded-xl space-y-3 relative">
                      <button
                        onClick={() => removeSkillCategory(catIndex)}
                        className="absolute top-3 right-3 text-slate-500 hover:text-red-400 transition"
                        title="Usuń całą kategorię"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div>
                        <label className="block text-[10px] font-medium text-slate-500 uppercase">Kategoria (np. Języki, Frontend)</label>
                        <input
                          type="text"
                          value={categoryBlock.category}
                          onChange={(e) => handleSkillCategoryChange(catIndex, e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white font-bold focus:outline-none mt-1"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <label className="block text-[10px] font-medium text-slate-500 uppercase">Zdolności / Technologie</label>
                          <button
                            type="button"
                            onClick={() => addSkillToCategory(catIndex)}
                            className="text-[10px] text-emerald-400 hover:underline flex items-center gap-0.5"
                          >
                            <Plus className="w-2.5 h-2.5" /> Dodaj słowo
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-1.5 p-2 bg-slate-950 rounded-lg border border-slate-800">
                          {categoryBlock.items.map((item, itemIndex) => (
                            <div key={itemIndex} className="flex items-center gap-1 bg-slate-800 text-slate-200 px-2 py-1 rounded text-xs border border-slate-700">
                              <input
                                type="text"
                                value={item}
                                onChange={(e) => handleSkillChange(catIndex, itemIndex, e.target.value)}
                                className="bg-transparent border-none text-xs text-white focus:outline-none w-20 sm:w-24 font-medium"
                              />
                              <button
                                type="button"
                                onClick={() => removeSkillFromCategory(catIndex, itemIndex)}
                                className="text-slate-400 hover:text-red-400"
                              >
                                &times;
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 6. Languages */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                      <Globe className="w-4 h-4 text-amber-400" />
                      Języki Obce
                    </h3>
                    <button
                      onClick={addLanguage}
                      className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 font-semibold"
                    >
                      <Plus className="w-3.5 h-3.5" /> Dodaj
                    </button>
                  </div>

                  {cvData.languages.map((lang, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-slate-900/40 border border-slate-800/80 rounded-xl relative">
                      <div className="flex-1 grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={lang.name}
                          placeholder="Język"
                          onChange={(e) => handleLanguageChange(index, 'name', e.target.value)}
                          className="bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-xs text-white focus:outline-none"
                        />
                        <input
                          type="text"
                          value={lang.level}
                          placeholder="Poziom (np. C1)"
                          onChange={(e) => handleLanguageChange(index, 'level', e.target.value)}
                          className="bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-xs text-white focus:outline-none"
                        />
                      </div>
                      <button
                        onClick={() => removeLanguage(index)}
                        className="text-slate-500 hover:text-red-400 px-2"
                      >
                        <Trash2 className="w-4.5 h-4.5" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* 7. GDPR Clause */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-200 border-b border-slate-800 pb-2">
                    Klauzula RODO / Polityka Prywatności
                  </h3>
                  <div>
                    <textarea
                      value={cvData.clause}
                      onChange={(e) => handlePersonalChange('clause', e.target.value)}
                      rows={5}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-sky-500 resize-none leading-relaxed"
                    />
                  </div>
                </div>

              </motion.div>
            )}

            {/* TAB CONTENT: PREVIEW & THEME INFO */}
            {activeTab === 'preview' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4 text-slate-300 text-sm"
              >
                <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800/80 space-y-3">
                  <h4 className="font-semibold text-slate-100 flex items-center gap-2 text-xs uppercase tracking-wider text-sky-400">
                    <Layout className="w-4 h-4" />
                    Wybierz Styl Prezentacji CV
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Każdy z poniższych szablonów został zakodowany przy użyciu nowoczesnych reguł układu CSS (Grid, Flexbox) i jest całkowicie niezależny. Wybierz ten, który najlepiej pasuje do Twojej profesji:
                  </p>

                  <div className="grid grid-cols-1 gap-2.5 pt-2">
                    {Object.entries(THEMES).map(([key, themeObj]) => (
                      <button
                        key={key}
                        onClick={() => setSelectedTheme(key as ThemeName)}
                        className={`p-3 rounded-lg border text-left transition flex items-center justify-between ${
                          selectedTheme === key
                            ? 'bg-sky-500/10 border-sky-500 text-white'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                        }`}
                      >
                        <div>
                          <div className="text-xs font-bold text-slate-200">{themeObj.label}</div>
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            {key === 'classic' && 'Wycentrowany nagłówek, elegancka czcionka Inter, klasyczny rozkład'}
                            {key === 'navy_two_column' && 'Dwukolumnowy układ z ciemnym panelem bocznym i czystymi ikonami'}
                            {key === 'minimal' && 'Styl szwajcarski, surowy krój, bezszeryfowa dominacja, wysoki kontrast'}
                            {key === 'bento' && 'Strukturalne zaokrąglone klocki, nowoczesny design techniczny'}
                          </div>
                        </div>
                        {selectedTheme === key && <div className="w-2 h-2 rounded-full bg-sky-400 shadow-sm shadow-sky-400" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-slate-900/30 rounded-xl border border-dashed border-slate-800 space-y-2">
                  <h4 className="font-medium text-xs text-slate-400 uppercase tracking-wider">
                    Szybkie drukowanie i PDF
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Naciśnij przycisk <span className="text-sky-400 font-semibold">Drukuj / PDF</span> na górze, aby otworzyć systemowe okno wydruku. Szablony posiadają specjalne arkusze stylów <code>@media print</code>, które automatycznie ukryją elementy interfejsu i zoptymalizują marginesy do formatu kartki A4.
                  </p>
                </div>
              </motion.div>
            )}

            {/* TAB CONTENT: HTML/CSS RAW CODE SOURCE */}
            {activeTab === 'code' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-mono">index.html (HTML5 + CSS3)</span>
                  <button
                    onClick={handleCopyCode}
                    className="text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700 px-2.5 py-1 rounded text-slate-200 flex items-center gap-1"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Skopiowano!' : 'Skopiuj cały kod'}</span>
                  </button>
                </div>

                <div className="relative">
                  <textarea
                    readOnly
                    value={generateSingleFileHTML(cvData, selectedTheme)}
                    rows={16}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-[11px] font-mono text-emerald-400 focus:outline-none focus:border-slate-700 leading-relaxed overflow-x-auto resize-none whitespace-pre"
                  />
                  <div className="absolute bottom-2 right-2 px-2 py-1 bg-slate-900 rounded border border-slate-800 text-[10px] text-slate-400 font-mono">
                    Samodzielny plik (Single file)
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  Powyższy kod zawiera <strong>kompletny dokument HTML5</strong> wraz z osadzonym arkuszem stylów CSS, czcionkami Google Fonts oraz wektorowymi ikonami SVG. Możesz go zapisać jako plik z rozszerzeniem <code>.html</code> na swoim komputerze i otworzyć w dowolnej przeglądarce!
                </p>
              </motion.div>
            )}

          </div>

          {/* Footer signature */}
          <div className="p-4 border-t border-slate-800 text-center text-xs text-slate-500 bg-slate-950">
            System stworzony z <Heart className="w-3 h-3 inline-block text-rose-500 fill-rose-500 mx-0.5" /> w czystym HTML, CSS i React
          </div>
        </div>

        {/* Right Column: Live Premium Paper Preview */}
        <div className="lg:col-span-7 xl:col-span-8 bg-slate-900 overflow-y-auto flex justify-center items-start p-4 sm:p-8 md:p-12 min-h-full">
          
          {/* Dynamic Resume Page */}
          <div className="w-full max-w-[800px] shadow-2xl shadow-black/40 rounded-lg overflow-hidden border border-slate-800/50 bg-white text-slate-900">
            
            {/* 1. CLASSIC THEME PREVIEW */}
            {selectedTheme === 'classic' && (
              <div className="p-6 sm:p-12 min-h-[1050px] flex flex-col justify-between bg-white select-text">
                <div>
                  <div className="text-center border-b-2 border-slate-100 pb-6 mb-6">
                    {cvData.photo && (
                      <div className="flex justify-center mb-4">
                        <img
                          src={cvData.photo}
                          alt={cvData.name}
                          className="w-24 h-24 rounded-full object-cover border-3 border-slate-100 shadow-sm"
                        />
                      </div>
                    )}
                    <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">{cvData.name}</h2>
                    <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest mt-1">{cvData.title}</p>
                    
                    <div className="flex flex-wrap justify-center gap-y-2 gap-x-4 mt-4 text-xs text-slate-500 font-medium">
                      {cvData.email && (
                        <span className="flex items-center gap-1">
                          <Mail className="w-3.5 h-3.5 text-slate-400" />
                          <a href={`mailto:${cvData.email}`} className="hover:text-slate-800">{cvData.email}</a>
                        </span>
                      )}
                      {cvData.phone && (
                        <span className="flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5 text-slate-400" />
                          <span>{cvData.phone}</span>
                        </span>
                      )}
                      {cvData.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span>{cvData.location}</span>
                        </span>
                      )}
                      {cvData.linkedin && (
                        <span className="flex items-center gap-1">
                          <Linkedin className="w-3.5 h-3.5 text-slate-400" />
                          <span className="truncate max-w-[120px]">{cvData.linkedin}</span>
                        </span>
                      )}
                      {cvData.github && (
                        <span className="flex items-center gap-1">
                          <Github className="w-3.5 h-3.5 text-slate-400" />
                          <span className="truncate max-w-[120px]">{cvData.github}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Left 2 cols: Summary + Experience */}
                    <div className="md:col-span-2 space-y-6">
                      {cvData.summary && (
                        <section>
                          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1.5 mb-3 flex items-center gap-2">
                            Profil Zawodowy
                          </h3>
                          <p className="text-xs text-slate-600 leading-relaxed text-justify">{cvData.summary}</p>
                        </section>
                      )}

                      <section>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1.5 mb-4 flex items-center gap-2">
                          <Briefcase className="w-4 h-4 text-slate-700" />
                          Doświadczenie Zawodowe
                        </h3>
                        <div className="space-y-5">
                          {cvData.experience.map((exp, idx) => (
                            <div key={idx} className="space-y-1">
                              <div className="flex justify-between items-start flex-wrap gap-1">
                                <div>
                                  <span className="text-xs font-bold text-slate-800">{exp.role}</span>
                                  <span className="text-xs text-slate-500"> &middot; {exp.company}</span>
                                </div>
                                <span className="text-[11px] font-medium text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">{exp.period}</span>
                              </div>
                              <ul className="list-disc pl-4 text-xs text-slate-600 space-y-1 mt-1">
                                {exp.description.map((desc, dIdx) => (
                                  <li key={dIdx}>{desc}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>

                    {/* Right 1 col: Skills, Languages, Education */}
                    <div className="space-y-6 border-t md:border-t-0 md:border-l border-slate-100 md:pl-6">
                      <section>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1.5 mb-3 flex items-center gap-2">
                          <Code2 className="w-4 h-4 text-slate-700" />
                          Umiejętności
                        </h3>
                        <div className="space-y-3">
                          {cvData.skills.map((skill, sIdx) => (
                            <div key={sIdx} className="space-y-1">
                              <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">{skill.category}</div>
                              <div className="flex flex-wrap gap-1">
                                {skill.items.map((item, iIdx) => (
                                  <span key={iIdx} className="text-[10px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded border border-slate-200/50">
                                    {item}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>

                      {cvData.languages.length > 0 && (
                        <section>
                          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1.5 mb-2 flex items-center gap-2">
                            <Globe className="w-4 h-4 text-slate-700" />
                            Języki
                          </h3>
                          <div className="space-y-1.5 text-xs">
                            {cvData.languages.map((lang, lIdx) => (
                              <div key={lIdx} className="flex justify-between">
                                <span className="font-semibold text-slate-700">{lang.name}</span>
                                <span className="text-slate-500 font-medium">{lang.level}</span>
                              </div>
                            ))}
                          </div>
                        </section>
                      )}

                      <section>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1.5 mb-3 flex items-center gap-2">
                          <GraduationCap className="w-4 h-4 text-slate-700" />
                          Wykształcenie
                        </h3>
                        <div className="space-y-3">
                          {cvData.education.map((edu, eIdx) => (
                            <div key={eIdx} className="space-y-0.5">
                              <div className="text-xs font-bold text-slate-800">{edu.school}</div>
                              <div className="text-[11px] text-slate-500 font-medium">{edu.degree}</div>
                              <div className="text-[10px] text-slate-400">{edu.period}</div>
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>
                  </div>
                </div>

                <div className="text-[9px] text-slate-400 text-justify border-t border-slate-100 pt-4 mt-8 leading-normal select-text">
                  {cvData.clause}
                </div>
              </div>
            )}

            {/* 2. NAVY TWO COLUMN PREVIEW */}
            {selectedTheme === 'navy_two_column' && (
              <div className="min-h-[1050px] flex flex-col md:flex-row bg-white select-text">
                {/* Left side panel */}
                <div className="md:w-1/3 bg-slate-50 text-slate-700 p-8 flex flex-col gap-6 border-r border-slate-200">
                  {cvData.photo && (
                    <div className="flex justify-center mb-2">
                      <img
                        src={cvData.photo}
                        alt={cvData.name}
                        className="w-24 h-24 rounded-full object-cover border-3 border-white shadow-md"
                      />
                    </div>
                  )}
                  <div className="space-y-4">
                    <div className="text-sm font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-2">
                      Dane Osobowe
                    </div>
                    <div className="space-y-3 text-xs">
                      {cvData.email && (
                        <div className="flex items-center gap-2 text-slate-600">
                          <Mail className="w-3.5 h-3.5 text-sky-600 flex-shrink-0" />
                          <span className="truncate">{cvData.email}</span>
                        </div>
                      )}
                      {cvData.phone && (
                        <div className="flex items-center gap-2 text-slate-600">
                          <Phone className="w-3.5 h-3.5 text-sky-600 flex-shrink-0" />
                          <span>{cvData.phone}</span>
                        </div>
                      )}
                      {cvData.location && (
                        <div className="flex items-center gap-2 text-slate-600">
                          <MapPin className="w-3.5 h-3.5 text-sky-600 flex-shrink-0" />
                          <span>{cvData.location}</span>
                        </div>
                      )}
                      {cvData.linkedin && (
                        <div className="flex items-center gap-2 text-slate-600">
                          <Linkedin className="w-3.5 h-3.5 text-sky-600 flex-shrink-0" />
                          <span className="truncate">{cvData.linkedin}</span>
                        </div>
                      )}
                      {cvData.github && (
                        <div className="flex items-center gap-2 text-slate-600">
                          <Github className="w-3.5 h-3.5 text-sky-600 flex-shrink-0" />
                          <span className="truncate">{cvData.github}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="text-sm font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-2">
                      Umiejętności
                    </div>
                    <div className="space-y-3">
                      {cvData.skills.map((skill, sIdx) => (
                        <div key={sIdx} className="space-y-1">
                          <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">{skill.category}</div>
                          <div className="flex flex-wrap gap-1">
                            {skill.items.map((item, iIdx) => (
                              <span key={iIdx} className="text-[9px] font-medium bg-white border border-slate-200 text-slate-700 px-1.5 py-0.5 rounded shadow-sm">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {cvData.languages.length > 0 && (
                    <div className="space-y-4">
                      <div className="text-sm font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-2">
                        Języki
                      </div>
                      <div className="space-y-2 text-xs">
                        {cvData.languages.map((lang, lIdx) => (
                          <div key={lIdx} className="flex flex-col">
                            <span className="font-bold text-slate-800">{lang.name}</span>
                            <span className="text-[10px] text-sky-600 font-medium">{lang.level}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-4">
                    <div className="text-sm font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-2">
                      Wykształcenie
                    </div>
                    <div className="space-y-3 text-xs">
                      {cvData.education.map((edu, eIdx) => (
                        <div key={eIdx} className="space-y-0.5">
                          <div className="font-bold text-slate-800">{edu.school}</div>
                          <div className="text-slate-600 text-[11px]">{edu.degree}</div>
                          <div className="text-slate-500 text-[10px]">{edu.period}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right content panel */}
                <div className="md:w-2/3 p-8 sm:p-12 flex flex-col justify-between bg-white text-slate-800">
                  <div className="space-y-6">
                    <header className="border-b border-slate-100 pb-4">
                      <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">{cvData.name}</h2>
                      <p className="text-sm font-bold text-sky-600 uppercase tracking-wider mt-1">{cvData.title}</p>
                    </header>

                    {cvData.summary && (
                      <section className="space-y-2">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Profil Zawodowy</h3>
                        <p className="text-xs text-slate-600 leading-relaxed text-justify">{cvData.summary}</p>
                      </section>
                    )}

                    <section className="space-y-4">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-1">Doświadczenie Zawodowe</h3>
                      <div className="space-y-5">
                        {cvData.experience.map((exp, idx) => (
                          <div key={idx} className="space-y-1">
                            <div className="flex justify-between items-start flex-wrap gap-1">
                              <div>
                                <span className="text-xs font-bold text-slate-800">{exp.role}</span>
                                <span className="text-xs text-slate-500"> &middot; {exp.company}</span>
                              </div>
                              <span className="text-[10px] font-bold text-sky-600 uppercase tracking-wider">{exp.period}</span>
                            </div>
                            <ul className="list-disc pl-4 text-xs text-slate-600 space-y-1 mt-1">
                              {exp.description.map((desc, dIdx) => (
                                <li key={dIdx}>{desc}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>

                  <div className="text-[9px] text-slate-400 text-justify border-t border-slate-100 pt-4 mt-8 leading-normal">
                    {cvData.clause}
                  </div>
                </div>
              </div>
            )}

            {/* 3. SWISS MINIMAL PREVIEW */}
            {selectedTheme === 'minimal' && (
              <div className="p-8 sm:p-14 min-h-[1050px] flex flex-col justify-between bg-white text-black select-text">
                <div>
                  <header className="border-b-2 border-black pb-5 mb-8 flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div className="flex-1">
                      <h2 className="text-4xl font-extrabold tracking-tighter uppercase font-serif">{cvData.name}</h2>
                      <p className="text-xs font-mono font-bold uppercase tracking-widest mt-1 text-slate-800">{cvData.title}</p>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-6 text-[10px] font-mono border-t border-slate-150 pt-4 text-slate-700">
                        {cvData.email && <div>EMAIL: <a href={`mailto:${cvData.email}`} className="underline">{cvData.email}</a></div>}
                        {cvData.phone && <div>TEL: {cvData.phone}</div>}
                        {cvData.location && <div>MIEJSCOWOŚĆ: {cvData.location}</div>}
                        {cvData.linkedin && <div>LINKEDIN: {cvData.linkedin}</div>}
                        {cvData.github && <div>GITHUB: {cvData.github}</div>}
                        {cvData.website && <div>WWW: {cvData.website}</div>}
                      </div>
                    </div>
                    {cvData.photo && (
                      <img
                        src={cvData.photo}
                        alt={cvData.name}
                        className="w-20 h-20 object-cover border-2 border-black rounded flex-shrink-0"
                      />
                    )}
                  </header>

                  <div className="space-y-6">
                    {cvData.summary && (
                      <section className="grid grid-cols-1 md:grid-cols-4 gap-2">
                        <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">O Mnie //</h3>
                        <p className="md:col-span-3 text-xs text-black leading-relaxed text-justify">{cvData.summary}</p>
                      </section>
                    )}

                    <section className="grid grid-cols-1 md:grid-cols-4 gap-2">
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">Doświadczenie //</h3>
                      <div className="md:col-span-3 space-y-5">
                        {cvData.experience.map((exp, idx) => (
                          <div key={idx} className="space-y-1">
                            <div className="flex justify-between items-start border-b border-slate-200 pb-1">
                              <span className="text-xs font-bold uppercase">{exp.role} — {exp.company}</span>
                              <span className="text-[10px] font-mono text-slate-500">{exp.period}</span>
                            </div>
                            <ul className="list-disc pl-4 text-xs text-slate-700 space-y-1 mt-1">
                              {exp.description.map((desc, dIdx) => (
                                <li key={dIdx}>{desc}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">Edukacja //</h3>
                      <div className="md:col-span-3 space-y-3">
                        {cvData.education.map((edu, eIdx) => (
                          <div key={eIdx} className="flex justify-between items-start border-b border-slate-100 pb-1 text-xs">
                            <div>
                              <span className="font-bold">{edu.school}</span>
                              <span className="text-slate-500"> &middot; {edu.degree}</span>
                            </div>
                            <span className="text-[10px] font-mono text-slate-400">{edu.period}</span>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="grid grid-cols-1 md:grid-cols-4 gap-2">
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">Skille //</h3>
                      <div className="md:col-span-3 space-y-2">
                        {cvData.skills.map((skill, sIdx) => (
                          <div key={sIdx} className="text-xs">
                            <span className="font-bold uppercase font-mono text-[10px] text-slate-500">{skill.category}: </span>
                            <span className="text-black">{skill.items.join(', ')}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                </div>

                <div className="text-[9px] text-slate-400 text-justify border-t-2 border-black pt-4 mt-8 font-mono">
                  {cvData.clause}
                </div>
              </div>
            )}

            {/* 4. BENTO TECH GRID PREVIEW */}
            {selectedTheme === 'bento' && (
              <div className="p-4 sm:p-8 min-h-[1050px] flex flex-col justify-between bg-stone-50 select-text">
                <div className="space-y-4">
                  
                  {/* Header box */}
                  <header className="bg-white border border-stone-200 p-6 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center gap-4">
                      {cvData.photo && (
                        <img
                          src={cvData.photo}
                          alt={cvData.name}
                          className="w-14 h-14 rounded-lg object-cover border border-stone-200 shadow-sm flex-shrink-0"
                        />
                      )}
                      <div>
                        <h2 className="text-2xl font-black text-stone-900 tracking-tight">{cvData.name}</h2>
                        <p className="text-xs font-bold uppercase tracking-wider text-teal-600 mt-0.5">{cvData.title}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-stone-500">
                      {cvData.email && <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-teal-600" />{cvData.email}</span>}
                      {cvData.phone && <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-teal-600" />{cvData.phone}</span>}
                      {cvData.location && <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-teal-600" />{cvData.location}</span>}
                      {cvData.linkedin && <span className="flex items-center gap-1.5"><Linkedin className="w-3.5 h-3.5 text-teal-600" /><span className="truncate max-w-[100px]">{cvData.linkedin}</span></span>}
                    </div>
                  </header>

                  {/* Bento Layout Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    {/* Left: Summary and Experience */}
                    <div className="md:col-span-7 flex flex-col gap-4">
                      {cvData.summary && (
                        <div className="bg-white border border-stone-200 p-5 rounded-xl">
                          <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">Profil zawodowy</h3>
                          <p className="text-xs text-stone-600 leading-relaxed text-justify">{cvData.summary}</p>
                        </div>
                      )}

                      <div className="bg-white border border-stone-200 p-5 rounded-xl flex-1">
                        <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                          <Briefcase className="w-3.5 h-3.5 text-teal-600" />
                          Doświadczenie
                        </h3>
                        <div className="space-y-4">
                          {cvData.experience.map((exp, idx) => (
                            <div key={idx} className="space-y-1">
                              <div className="flex justify-between items-start flex-wrap gap-1">
                                <div>
                                  <span className="text-xs font-bold text-stone-800">{exp.role}</span>
                                  <span className="text-xs text-stone-400"> @ {exp.company}</span>
                                </div>
                                <span className="text-[10px] bg-stone-100 text-stone-600 font-medium px-2 py-0.5 rounded">{exp.period}</span>
                              </div>
                              <ul className="list-disc pl-4 text-xs text-stone-600 space-y-1">
                                {exp.description.map((desc, dIdx) => (
                                  <li key={dIdx}>{desc}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right: Skills + Education */}
                    <div className="md:col-span-5 flex flex-col gap-4">
                      <div className="bg-white border border-stone-200 p-5 rounded-xl">
                        <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                          <Code2 className="w-3.5 h-3.5 text-teal-600" />
                          Kompetencje
                        </h3>
                        <div className="space-y-3">
                          {cvData.skills.map((skill, sIdx) => (
                            <div key={sIdx} className="space-y-1">
                              <div className="text-[10px] font-bold text-teal-600 uppercase tracking-wider">{skill.category}</div>
                              <div className="flex flex-wrap gap-1">
                                {skill.items.map((item, iIdx) => (
                                  <span key={iIdx} className="text-[9px] font-bold bg-stone-100 text-stone-700 px-2 py-0.5 rounded">
                                    {item}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-white border border-stone-200 p-5 rounded-xl">
                        <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                          <GraduationCap className="w-3.5 h-3.5 text-teal-600" />
                          Wykształcenie
                        </h3>
                        <div className="space-y-3">
                          {cvData.education.map((edu, eIdx) => (
                            <div key={eIdx} className="space-y-0.5">
                              <div className="text-xs font-bold text-stone-800 leading-tight">{edu.school}</div>
                              <div className="text-[11px] text-stone-500 font-medium">{edu.degree}</div>
                              <div className="text-[10px] text-stone-400">{edu.period}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {cvData.languages.length > 0 && (
                        <div className="bg-white border border-stone-200 p-5 rounded-xl">
                          <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                            <Globe className="w-3.5 h-3.5 text-teal-600" />
                            Języki
                          </h3>
                          <div className="space-y-1.5 text-xs">
                            {cvData.languages.map((lang, lIdx) => (
                              <div key={lIdx} className="flex justify-between">
                                <span className="font-semibold text-stone-700">{lang.name}</span>
                                <span className="text-teal-600 font-bold text-[11px]">{lang.level}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="text-[9px] text-stone-400 text-justify border-t border-stone-200 pt-4 mt-6 leading-relaxed">
                  {cvData.clause}
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
