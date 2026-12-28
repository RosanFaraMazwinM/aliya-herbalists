import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const signupUser = async userDetails => {
  const response = await api.post('/auth/signup', userDetails)
  return response.data
}

export const loginUser = async userDetails => {
  const response = await api.post('/auth/login', userDetails)
  return response.data
}

export const getCurrentUser = async () => {
  const response = await api.get('/auth/me')
  return response.data
}

export const logoutUser = async () => {
  const response = await api.post('/auth/logout')
  return response.data
}

export default api
