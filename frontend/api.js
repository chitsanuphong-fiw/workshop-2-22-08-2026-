/**
 * IdeaAPI - Data Access & CRUD Service Layer
 * 
 * This file encapsulates all data fetching and mutation logic.
 * Communicates with the Express backend running at http://localhost:3000.
 */

const API_BASE_URL = 'http://localhost:3000/api/ideas';

// The API interface used by the UI layer
const IdeaAPI = {
  /**
   * Fetch all ideas
   * @returns {Promise<Array>} List of ideas
   */
  async getAll() {
    const res = await fetch(API_BASE_URL);
    if (!res.ok) {
      throw new Error('Failed to fetch ideas');
    }
    return await res.json();
  },

  /**
   * Fetch a single idea by ID
   * @param {string} id
   * @returns {Promise<Object|null>}
   */
  async getById(id) {
    const res = await fetch(`${API_BASE_URL}/${id}`);
    if (res.status === 404) {
      return null;
    }
    if (!res.ok) {
      throw new Error('Failed to fetch idea');
    }
    return await res.json();
  },

  /**
   * Create a new idea
   * @param {Object} ideaData - { title, status, description }
   * @returns {Promise<Object>} Created idea object
   */
  async create(ideaData) {
    const res = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(ideaData)
    });
    if (!res.ok) {
      throw new Error('Failed to create idea');
    }
    return await res.json();
  },

  /**
   * Update an existing idea
   * @param {string} id - Idea ID
   * @param {Object} updateData - { title, status, description }
   * @returns {Promise<Object|null>} Updated idea object
   */
  async update(id, updateData) {
    const res = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(updateData)
    });
    if (!res.ok) {
      throw new Error('Failed to update idea');
    }
    return await res.json();
  },

  /**
   * Delete an idea by ID
   * @param {string} id - Idea ID
   * @returns {Promise<boolean>} True if deleted
   */
  async delete(id) {
    const res = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE'
    });
    if (!res.ok) {
      throw new Error('Failed to delete idea');
    }
    return true;
  }
};
