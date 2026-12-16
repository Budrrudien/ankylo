import axios from 'axios'

const baseUrl = 'http://localhost:3002/api/transfers'

const getAll = () => axios.get(baseUrl).then((response) => response.data)

const create = (newTransfer) => axios.post(baseUrl, newTransfer).then((response) => response.data)

export default { getAll, create }
