import axios from 'axios'

const apiClient = axios.create({
    baseURL: 'https://api.olympics.kevle.xyz',
    withCredentials: false,
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
    }
})


export default {
    getOlympic() {
        return apiClient.get('/medals')
    }
}