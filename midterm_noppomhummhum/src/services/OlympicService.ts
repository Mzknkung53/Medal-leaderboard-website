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
    return apiClient.get('/all-countries')
  },
  getCountrieById(id: number) {
    return apiClient.get(`/countries/${id}`);
  },
  getAllUsers() {
    return apiClient.get('/getAllUser')
  }
};
