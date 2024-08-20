import axios, { type AxiosResponse } from 'axios'

const apiClient = axios.create({
  baseURL: 'https://my-json-server.typicode.com/OwnNUphaT/ProjectDatabaseMedals/',
  withCredentials: false,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json'
  }
})

export default {
    getMedals(perPage: number, page: number) {
      return apiClient.get('/medals?_limit=' + perPage + '&_page=' + page)
    },
    getMedalById(id: number) {
      return apiClient.get(`/medals/${id}`)
    }
}