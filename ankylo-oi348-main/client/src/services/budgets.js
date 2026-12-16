import axios from "axios";

const baseUrl = 'http://localhost:3002/api/budgets'

const getAll = () => {
    const request = axios.get(baseUrl)
    return request.then(response => response.data)
};

//Overall limit for a specific month
const getOverall = (year, month) => {
    const request = axios.get(
        `${baseUrl}/overall/${year}/${month}`
    );
    return request.then(response => response.data)
};

//Create or update the limit for a specific month
const saveOverall = (year, month, amountLimit) => {
    const request = axios.put(
        `${baseUrl}/overall/${year}/${month}`,
        { amount_limit: amountLimit }
    );
    return request.then(response => response.data);
};

//Create a category budget
const create = newBudget => {
    const request = axios.post(baseUrl, newBudget)
    return request.then(response => response.data)
}

//edit a category budget
const update = (id, updateBudget) => {
    const request = axios.put(`${baseUrl}/${id}`, updateBudget)
    return request.then(response => response.data)
}

const remove = id => {
    const request = axios.delete(`${baseUrl}/${id}`)
    return request.then(response => response.data)
}

const carryForward = (year, month) => {
    const request = axios.post(
        `${baseUrl}/carry-forward/${year}/${month}`
    )
    return request.then(response => response.data)
}

export default {
    getAll,
    getOverall,
    saveOverall,
    create,
    update,
    remove,
    carryForward
};