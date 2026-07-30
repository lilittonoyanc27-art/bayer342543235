export type TenseType = 'present' | 'past' | 'mixed';

export type PlayerId = 'gor' | 'gayane';

export interface Question {
  id: string;
  tense: 'present' | 'past';
  armenianText: string;
  russianText: string;
  spanishCorrect: string;
  options: string[];
  explanation: string;
  verb: string;
}

export interface DialogueLine {
  id: string;
  speaker: 'gor' | 'gayane';
  spanishText: string;
  armenianText: string;
  russianText: string;
  tense: 'present' | 'past';
  blankWord?: string;
  options?: string[];
  explanation?: string;
}

export interface DialogueScenario {
  id: string;
  title: string;
  titleArmenian: string;
  description: string;
  tense: TenseType;
  lines: DialogueLine[];
}

export interface VerbConjugation {
  verbSpanish: string;
  verbArmenian: string;
  verbRussian: string;
  type: '-ar' | '-er' | '-ir' | 'irregular';
  present: {
    yo: string;
    tu: string;
    el: string;
    nosotros: string;
    vosotros: string;
    ellos: string;
  };
  past: {
    yo: string;
    tu: string;
    el: string;
    nosotros: string;
    vosotros: string;
    ellos: string;
  };
}

export interface PlayerStats {
  gorScore: number;
  gayaneScore: number;
  gorStreak: number;
  gayaneStreak: number;
  gamesPlayed: number;
  gorWins: number;
  gayaneWins: number;
}
