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
  getCountries() {
    return apiClient.get('/countries');
  },
  getCountrieById(id: number) {
    return apiClient.get(`/countries/${id}`);
  },
};
