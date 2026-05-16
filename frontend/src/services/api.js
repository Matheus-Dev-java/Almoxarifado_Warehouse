import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
})

export const listarItens = () => api.get('/itens')
export const buscarItem = (id) => api.get(`/itens/${id}`)
export const cadastrarItem = (data) => api.post('/itens', data)
export const atualizarItem = (id, data) => api.put(`/itens/${id}`, data)
export const deletarItem = (id) => api.delete(`/itens/${id}`)
export const listarAbaixoDoMinimo = () => api.get('/itens/alerta/abaixo-do-minimo')
export const atualizarQuantidade = (id, quantidadeEstoque) =>
  api.patch(`/itens/${id}/quantidade`, { quantidadeEstoque })

export default api