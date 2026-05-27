export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Platform';
  tools: string[];
  isPremium?: boolean;
}

export interface QA {
  question: string;
  analogy: string;
  answer: string;
  commands: string[];
  troubleshooting?: {
    question: string;
    answer: string;
  };
}
