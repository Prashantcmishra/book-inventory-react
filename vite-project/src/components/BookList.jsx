import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import '../styles/BookList.css';

function BookList() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getBooks();
      setBooks(data);
    } catch (error) {
      setError('Failed to load books. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      try {
        await api.deleteBook(id);
        setBooks(books.filter(book => book.id !== id));
      } catch (error) {
        alert('Error deleting book. Please try again.');
      }
    }
  };

  const filteredBooks = books.filter(book =>
    book.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.publisher?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading books...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p>{error}</p>
        <button onClick={loadBooks} className="btn-retry">Retry</button>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Book Inventory Management</h1>
        <p className="page-subtitle">Manage your collection of {books.length} books</p>
      </div>
      
      <div className="search-box">
        <input
          type="text"
          placeholder="🔍 Search by title, author, or publisher..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {filteredBooks.length === 0 ? (
        <div className="no-data-container">
          <p className="no-data-icon">📚</p>
          <p className="no-data-text">
            {searchTerm ? 'No books found matching your search' : 'No books in inventory'}
          </p>
          {!searchTerm && (
            <button onClick={() => navigate('/add')} className="btn-add-first">
              Add Your First Book
            </button>
          )}
        </div>
      ) : (
        <div className="table-wrapper">
          <div className="table-container">
            <table className="book-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Author</th>
                  <th>Publisher</th>
                  <th>Published</th>
                  <th>Pages</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBooks.map(book => (
                  <tr key={book.id}>
                    <td data-label="Title">
                      <strong>{book.title}</strong>
                    </td>
                    <td data-label="Author">{book.author}</td>
                    <td data-label="Publisher">{book.publisher}</td>
                    <td data-label="Published">{book.publishedDate}</td>
                    <td data-label="Pages">{book.pages}</td>
                    <td data-label="Actions">
                      <div className="actions">
                        <button
                          onClick={() => navigate(`/book/${book.id}`)}
                          className="btn btn-view"
                          title="View Details"
                        >
                          View
                        </button>
                        <button
                          onClick={() => navigate(`/edit/${book.id}`)}
                          className="btn btn-edit"
                          title="Edit Book"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(book.id, book.title)}
                          className="btn btn-delete"
                          title="Delete Book"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default BookList;