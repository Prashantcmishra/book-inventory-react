import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import '../styles/BookDetails.css';

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadBook();
  }, [id]);

  const loadBook = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getBook(id);
      setBook(data);
    } catch (error) {
      setError('Failed to load book details');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading book details...</p>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="error-container">
        <p>{error || 'Book not found'}</p>
        <button onClick={() => navigate('/')} className="btn-back">
          ← Back to List
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <button onClick={() => navigate('/')} className="btn-back">
        ← Back to List
      </button>
      
      <div className="book-details">
        <div className="details-header">
          <h1 className="book-title">{book.title}</h1>
          <p className="book-author">by {book.author}</p>
        </div>
        
        <div className="details-grid">
          <div className="detail-card">
            <div className="detail-icon">👤</div>
            <div className="detail-content">
              <span className="detail-label">Author</span>
              <span className="detail-value">{book.author}</span>
            </div>
          </div>
          
          <div className="detail-card">
            <div className="detail-icon">🏢</div>
            <div className="detail-content">
              <span className="detail-label">Publisher</span>
              <span className="detail-value">{book.publisher}</span>
            </div>
          </div>
          
          <div className="detail-card">
            <div className="detail-icon">📅</div>
            <div className="detail-content">
              <span className="detail-label">Published Date</span>
              <span className="detail-value">{book.publishedDate}</span>
            </div>
          </div>
          
          <div className="detail-card">
            <div className="detail-icon">🔢</div>
            <div className="detail-content">
              <span className="detail-label">ISBN</span>
              <span className="detail-value">{book.isbn}</span>
            </div>
          </div>
          
          <div className="detail-card">
            <div className="detail-icon">📄</div>
            <div className="detail-content">
              <span className="detail-label">Pages</span>
              <span className="detail-value">{book.pages} pages</span>
            </div>
          </div>
        </div>
        
        <div className="description-section">
          <h3 className="description-title">
            <span className="description-icon">📖</span>
            Description
          </h3>
          <p className="description-text">{book.description}</p>
        </div>
        
        <div className="action-buttons">
          <button 
            onClick={() => navigate(`/edit/${book.id}`)}
            className="btn-edit-large"
          >
            ✏️ Edit Book
          </button>
          <button 
            onClick={() => navigate('/')}
            className="btn-home"
          >
            🏠 Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookDetails;