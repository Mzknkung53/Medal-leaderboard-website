// Define TypeScript types to match your API response
export interface Organisation {
    code: string;
    description: string;
    longDescription: string;
    protocolOrder: number;
    descriptionOrder: number;
    longDescriptionOrder: number;
  }
  
  export interface MedalNOC {
    gender: string;
    sport: string;
    gold: number;
    silver: number;
    bronze: number;
    total: number;
    rank: number;
    rankEqual: string;
    sortRank: number;
    rankTotal: number;
    rankTotalEqual: string;
    sortRankTotal: number;
    org: string;
    organisation: Organisation;
  }
  
  export interface Olympics {
    medalNOC: MedalNOC[];
  }
  