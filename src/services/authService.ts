import api from "../api/axios"

export const authService = {
  register: (email: string, password: string) =>
    api.post('/auth/register', { email, password }),

  login: async (email: string, password: string) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('token', data.accessToken);
    return data;
  },

  logout: () => {
    localStorage.removeItem('token');
  },
};
