export type CharacterId = 'yaqoot' | 'maya' | 'tariq';

export type CharacterPose =
  | 'stand'
  | 'walk'
  | 'run'
  | 'sit'
  | 'wave'
  | 'point'
  | 'talk';

export type CharacterExpression = 'neutral' | 'happy' | 'focused' | 'curious';

export interface ProjectCaseStudy {
  id: number;
  title: string;
  role: string;
  timeframe: string;
  summary: string;
  details: string;
  impact: string;
  tech: string[];
  metrics: {
    team: number;
    sprints: number;
    completion: number;
  };
}

export interface TeamPersona {
  id: CharacterId;
  name: string;
  role: string;
  pillar: string;
  quote: string;
  detail: string;
  pose: CharacterPose;
  expression: CharacterExpression;
}

export interface StoryChapter {
  id: string;
  number: string;
  label: string;
}
