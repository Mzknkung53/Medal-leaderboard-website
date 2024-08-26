export interface Country {
  id: number,
  name: string,
  code: string,
  pop: string,
  area: string,
  medals: {
    gold: number,
    silver: number,
    bronze: number,
    sports: string[] 
  }
}