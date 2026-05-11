// app/api.ts
import axios from 'axios';

const API_URL = 'http://10.0.2.2:5000/api'; // ou 'http://localhost:5000/api' pour web

export const apiService = {
  login: async ({ identifier, password }: { identifier: string, password: string }) => {
    const response = await axios.post(`${API_URL}/auth/login`, {
      identifier,
      password,
    });
    return response.data;
  },
};
