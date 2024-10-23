import axios, { type AxiosResponse } from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:8080/',
  withCredentials: false,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

export default {
  getCountries(page = 1, limit = 5) {
    return apiClient.get(`/countries`, {
      params: {
        _limit: limit,
        _page: page,
      },
    });
  },
  getAllCountries() {
    return apiClient.get('/all-countries')
  },
  getCountrieById(id: number) {
    return apiClient.get(`/countries/${id}`);
  },
};
