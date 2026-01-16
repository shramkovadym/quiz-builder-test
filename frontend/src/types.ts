export type Option = {
  id?: number;
  text: string;
  isCorrect: boolean;
};

export type Question = {
  id?: number;
  text: string;
  type: 'boolean' | 'input' | 'checkbox';
  options?: Option[];
};

export type Quiz = {
  id: number;
  title: string;
  questions: Question[];
  _count?: {
    questions: number;
  };
};
