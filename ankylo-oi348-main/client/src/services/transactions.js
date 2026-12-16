import axios from 'axios'

const baseUrl = 'http://localhost:3002/api/transactions'

const getAll = () => {
    const request = axios.get(baseUrl)
    return request.then(response => response.data)
}

const create = newTransaction => {
    const request = axios.post(baseUrl, newTransaction)
    return request.then(response => response.data)
}

const update = (id, changedTransaction) => {
    const request = axios.put(`${baseUrl}/${id}`, changedTransaction)
    return request.then(response => response.data)
}

const remove = id => {
    const request = axios.delete(`${baseUrl}/${id}`)
    return request.then(response => response.data)
}



export default { getAll, create, update, remove }

