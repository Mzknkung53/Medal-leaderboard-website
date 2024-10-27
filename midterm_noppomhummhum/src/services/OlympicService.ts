import apiClient from "./AxiosClient";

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
    return apiClient.get('/all-countries');
  },

  getCountrieById(id: number) {
    return apiClient.get(`/countries/${id}`);
  },

  getAllUsers() {
    return apiClient.get('/getAllUser');
  }, // <== Add a missing comma here

  // New method for searching countries by name
  searchCountries(name: string, page = 1, limit = 5) {
    return apiClient.get(`/countries/search`, {
      params: {
        name,
        _page: page,
        _limit: limit,
      },
    });
  },
  getUser(id: number) {
    return apiClient.get(`/getUser/${id}`, {headers: {Authorization: 'Bearer ' + localStorage.getItem('access_token')}})
  }
};
