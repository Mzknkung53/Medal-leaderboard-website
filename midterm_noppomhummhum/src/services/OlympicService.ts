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
    getCountries(perPage: number, page: number) {
      return apiClient.get('/countries?_limit=' + perPage + '&_page=' + page)
    },
    getCountrieById(id: number) {
      return apiClient.get(`/countries/${id}`)
    }
}