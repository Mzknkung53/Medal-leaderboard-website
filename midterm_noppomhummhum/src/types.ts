export interface Country {
  countryName: string,
  Alpha2: string,
  detail: {
    capital : string,
    population : string,
    area : string
  }
}

export interface Result{
  country: Country,
  medal: Medals
}

export interface Medals {
  Alpha2 : string,
  goldMedals : [
      {
        amount: number,
        sport: string[]
      }
  ],
  silverMedals : [
      {
        amount: number,
        sport: string[]
      }
  ],
  bronzeMedals : [
      {
        amount: number,
        sport: string[]
      }
  ]
}