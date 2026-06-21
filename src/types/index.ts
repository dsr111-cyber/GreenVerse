export interface Mission {
  id: string;
  title: string;
  savings: number;
  impact: 'HIGH' | 'MID' | 'LOW';
}

export interface Stat {
  title: string;
  value: number;
  percent: number;
  color: string;
}

export interface Message {
  role: 'bot' | 'user';
  content: string;
}

export interface BreakdownStat {
  title: string;
  percent: number;
  color: string;
}

export interface SimulatorAction {
  id: string;
  label: string;
  impact: 'HIGH' | 'MEDIUM' | 'LOW';
  savings: number;
  active: boolean;
}

export interface EvolutionStage {
  level: number;
  name: string;
  active: boolean;
}

export interface Achievement {
  name: string;
  color: string;
  unlocked: boolean;
}
