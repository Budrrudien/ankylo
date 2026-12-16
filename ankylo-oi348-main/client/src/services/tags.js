import axios from 'axios'

// Base endpoint for tags management running on Express server port 3002
const baseUrl = 'http://localhost:3002/api/tags'

/**
 * Fetch all tags from database
 * @returns {Promise<Array>} List of tag objects
 */
export const getAll = async () => (await axios.get(baseUrl)).data

/**
 * Create a new tag entry
 * @param {Object} newObject - Tag data object { name, color }
 * @returns {Promise<Object>} Created tag object returned from server
 */
export const create = async (newObject) => (await axios.post(baseUrl, newObject)).data

/**
 * Update an existing tag by ID
 * @param {number|string} id - Target tag ID
 * @param {Object} newObject - Updated tag fields
 * @returns {Promise<Object>} Updated tag object from server
 */
export const update = async (id, newObject) => (await axios.put(`${baseUrl}/${id}`, newObject)).data

/**
 * Hard delete a tag entry by ID
 * @param {number|string} id - Target tag ID
 * @returns {Promise<Object>} Response confirmation payload
 */
export const remove = async (id) => (await axios.delete(`${baseUrl}/${id}`)).data

export default { getAll, create, update, remove }