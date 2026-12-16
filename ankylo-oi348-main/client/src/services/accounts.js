import axios from 'axios'
const baseUrl = 'http://localhost:3002/api/accounts'
const getAll = () => axios.get(baseUrl).then((response) => response.data)
const create = (newAccount) => axios.post(baseUrl, newAccount).then((response) => response.data)
// PUT replaces the account, so send the full record
const update = (id, account) => axios.put(`${baseUrl}/${id}`, account).then((response) => response.data)
export default { getAll, create, update }