import axios from "axios";

const API_BASE = process.env.REACT_APP_SERVER_URL || 'http://localhost:3001';

class UserService {
  getAuthHeaders() {
    try {
      const token = localStorage.getItem('token') || '';
      return {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
    } catch {
      return { headers: {} };
    }
  }

  async list() {
    const response = await axios.get(`${API_BASE}/users`, this.getAuthHeaders());
    return response.data;
  }

  async get(id) {
    const response = await axios.get(`${API_BASE}/users/${id}`, this.getAuthHeaders());
    return response.data;
  }

  async create(data) {
    const response = await axios.post(`${API_BASE}/users`, data, this.getAuthHeaders());
    return response.data;
  }

  async delete(id) {
    const response = await axios.delete(`${API_BASE}/users/${id}`, this.getAuthHeaders());
    return response.data;
  }

  async update(id, data) {
    const response = await axios.put(`${API_BASE}/users/${id}`, data, this.getAuthHeaders());
    return response.data;
  }
}

export default new UserService();
