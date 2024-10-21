export interface SportMedal {
  sportId: number;       
  sportName: string;     
  medalType: 'GOLD' | 'SILVER' | 'BRONZE'; 
  medalCount: number;    
}

export interface Country {
  countryId: number;           
  countryName: string;        
  countryCode: string;         
  countryDescription: string;  
  sportMedals: SportMedal[];   
}