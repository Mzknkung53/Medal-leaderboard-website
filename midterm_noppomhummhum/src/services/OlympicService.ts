import axios, { type AxiosResponse } from 'axios'

const apiClient = axios.create({
  baseURL: 'https://my-json-server.typicode.com/OwnNUphaT/ProjectDatabase/',
  withCredentials: false,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json'
  }
})

export default {
  getCountries(perPage: Number, page: Number): Promise<AxiosResponse<Event[]>> {
    return apiClient.get<Event[]>(`/countries?_limit=${perPage}&_page=${page}`)
  },

  getCountrieById(id: Number): Promise<AxiosResponse<Event>> {
    return apiClient.get<Event>(`/countries/${id}`)
  }
}