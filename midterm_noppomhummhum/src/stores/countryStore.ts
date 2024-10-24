// stores/countryStore.ts
import { defineStore } from 'pinia';
import type { Country } from '@/types';
import OlympicService from '@/services/OlympicService';


export const useCountryStore = defineStore('country', {
  state: () => ({
    country: null as Country | null,
    error: null as string | null,
    loading: false,
  }),
  actions: {
    async fetchCountry(code: number) {
      this.loading = true;
      try {
        const response = await OlympicService.getCountrieById(code);
        this.country = response.data;
        this.error = null;
      } catch (err: any) {
        this.country = null;
        if (err.response && err.response.status === 404) {
          this.error = 'Country not found';
        } else {
          this.error = 'Network error. Please try again later.';
        }
      } finally {
        this.loading = false;
      }
    },
    setCountry(country: Country) {
      this.country = country;
      this.error = null;
    },
    clearCountry() {
      this.country = null;
      this.error = null;
    },
    setBackgroundImage(url: string) {
      if (this.country) {
        this.country.backgroundImage = url; // Update the background image directly
      }
    }
  },
  getters: {
    hasError: (state) => state.error !== null,
  },
});
