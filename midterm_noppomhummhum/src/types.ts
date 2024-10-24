export interface Country {
  countryId: number;           
  countryName: string;        
  countryCode: string;         
  countryDescription: string;  
  backgroundImage: string;
  sportMedals: {
    sportId: number;       
    sportName: string;     
    goldMedalCount: number,
    silverMedalCount: number,
    bronzeMedalCount: number
  }   
}