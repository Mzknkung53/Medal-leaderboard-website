export interface Country {
  id: number,
  country: string,
  countryDetail: string,
  alpha2: string,
  population: number,
  area: number,
  medals: {
    gold: number,
    silver: number,
    bronze: number,
  },
  sportsWithMedals: {
    sportName: string,
    medals: {
      gold: number,
      silver: number,
      bronze: number,
    }
  }
}