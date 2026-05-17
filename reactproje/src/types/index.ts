// Üst menü sekmeleri için tanımlanan union veri tipi
export type ContentTab = 'giris' | 'tsx-temel' | 'props-mimari' | 'hooks-state' | 'interaktif-test';

export interface NavItem {
  id: ContentTab;
  label: string;
  icon: string;
}

export interface HeaderProps {
  activeTab: ContentTab;
  setActiveTab: (tab: ContentTab) => void;
}

export interface CodeBlockProps {
  language: string;
  code: string;
}

export interface AccordionItem {
  id: number;
  title: string;
  content: string;
}

export interface AccordionProps {
  items: AccordionItem[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}
