export interface MedalResults {
  results: Result[];
}

export interface Result {
  country: Country;
  medals: Medals;
  rank: number;
}

export interface Country {
  code: string;
  iso_alpha_2: string;
  iso_alpha_3: string;
  name: string;
}

export interface Medals {
  bronze: number;
  gold: number;
  silver: number;
  total: number;
}
