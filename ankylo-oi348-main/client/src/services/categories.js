import axios from 'axios'

// Base endpoint for categories API running on Express server port 3002
const baseUrl = 'http://localhost:3002/api/categories'

/**
 * Fetch all categories from backend database
 * @returns {Promise<Array>} List of category objects
 */
export const getAll = async () => {
  const response = await axios.get(baseUrl)
  return response.data
}

/**
 * Create a new category
 * @param {Object} newObject - Category payload { name, type }
 * @returns {Promise<Object>} Created category object returned from server
 */
export const create = async (newObject) => {
  const response = await axios.post(baseUrl, newObject)
  return response.data
}

/**
 * Update an existing category by ID
 * @param {number|string} id - Target category ID
 * @param {Object} newObject - Updated fields payload
 * @returns {Promise<Object>} Updated category object from server
 */
export const update = async (id, newObject) => {
  const response = await axios.put(`${baseUrl}/${id}`, newObject)
  return response.data
}

/**
 * Helper to soft-archive a category without deleting history
 * @param {number|string} id - Target category ID
 * @param {Object} currentCategory - Existing category, so its name is kept
 * @returns {Promise<Object>} Archived category object from server
 */
export const archive = async (id, currentCategory) => {
  const response = await axios.put(`${baseUrl}/${id}`, {
    ...currentCategory,
    is_archived: true
  })
  return response.data
}

export default { getAll, create, update, archive }