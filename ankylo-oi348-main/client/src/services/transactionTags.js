import axios from 'axios'

// Link table between transactions and tags, Express server on port 3002
const baseUrl = 'http://localhost:3002/api/transaction_tags'

export const getAll = async () => (await axios.get(baseUrl)).data

// newObject = { transaction_id, tag_id }
export const create = async (newObject) => (await axios.post(baseUrl, newObject)).data

// The primary key is the pair, so both ids go in the URL
export const remove = async (transactionId, tagId) =>
  (await axios.delete(`${baseUrl}/${transactionId}/${tagId}`)).data

export default { getAll, create, remove }
