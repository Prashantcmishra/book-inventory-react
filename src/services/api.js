const API_URL = 'https://6972f068b5f46f8b5825ad9c.mockapi.io/books';

export const api = {
  getBooks: async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to fetch books');
      return response.json();
    } catch (error) {
      console.error('Error fetching books:', error);
      throw error;
    }
  },
  
  getBook: async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`);
      if (!response.ok) throw new Error('Failed to fetch book');
      return response.json();
    } catch (error) {
      console.error('Error fetching book:', error);
      throw error;
    }
  },
  
  createBook: async (book) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(book)
      });
      if (!response.ok) throw new Error('Failed to create book');
      return response.json();
    } catch (error) {
      console.error('Error creating book:', error);
      throw error;
    }
  },
  
  updateBook: async (id, book) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(book)
      });
      if (!response.ok) throw new Error('Failed to update book');
      return response.json();
    } catch (error) {
      console.error('Error updating book:', error);
      throw error;
    }
  },
  
  deleteBook: async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, { 
        method: 'DELETE' 
      });
      if (!response.ok) throw new Error('Failed to delete book');
    } catch (error) {
      console.error('Error deleting book:', error);
      throw error;
    }
  }
};