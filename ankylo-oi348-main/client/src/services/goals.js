import axios from 'axios'
const baseUrl = 'http://localhost:3002/api/goals'
const getAll = () => axios.get(baseUrl).then((response) => response.data)
const create = (newGoal) => axios.post(baseUrl, newGoal).then((response) => response.data)
// PUT replaces the goal, so send the full record
const update = (id, goal) => axios.put(`${baseUrl}/${id}`, goal).then((response) => response.data)
const remove = (id) => axios.delete(`${baseUrl}/${id}`)
export default { getAll, create, update, remove }