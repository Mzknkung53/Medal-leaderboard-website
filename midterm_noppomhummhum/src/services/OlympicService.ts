import axios from 'axios'

const apiClient = axios.create({
    baseURL: 'https://olympics.com/OG2024/data/CIS_MedalNOCs~lang=ENG~comp=OG2024.json',
    withCredentials: false,
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
    }
})


export default {
    getOlympic() {
        return apiClient.get('')
    }
}