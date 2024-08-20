export interface Country {
  countryName: string,
  Alpha3: string,
  detail: {
    capital : string,
    population : string,
    area : string
  }
}

export interface Medals {
  Alpha3 : string,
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