import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import '../styles/BookForm.css';

function BookForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    publisher: '',
    publishedDate: '',
    isbn: '',
    pages: '',
    description: ''
  });

  useEffect(() => {
    if (id) {
      loadBook();
    }
  }, [id]);

  const loadBook = async () => {
    try {
      const data = await api.getBook(id);
      setFormData(data);
    } catch (error) {
      alert('Error loading book');
      navigate('/');
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.trim().length < 2) {
      newErrors.title = 'Title must be at least 2 characters';
    }
    
    if (!formData.author.trim()) {
      newErrors.author = 'Author is required';
    } else if (formData.author.trim().length < 2) {
      newErrors.author = 'Author name must be at least 2 characters';
    }
    
    if (!formData.publisher.trim()) {
      newErrors.publisher = 'Publisher is required';
    }
    
    if (!formData.publishedDate) {
      newErrors.publishedDate = 'Published date is required';
    } else {
      const selectedDate = new Date(formData.publishedDate);
      const today = new Date();
      if (selectedDate > today) {
        newErrors.publishedDate = 'Published date cannot be in the future';
      }
    }
    
    if (!formData.isbn.trim()) {
      newErrors.isbn = 'ISBN is required';
    } else if (!/^[\d-]+$/.test(formData.isbn)) {
      newErrors.isbn = 'ISBN should contain only numbers and hyphens';
    } else if (formData.isbn.replace(/-/g, '').length < 10) {
      newErrors.isbn = 'ISBN must be at least 10 digits';
    }
    
    if (!formData.pages) {
      newErrors.pages = 'Number of pages is required';
    } else if (isNaN(formData.pages) || parseInt(formData.pages) <= 0) {
      newErrors.pages = 'Pages must be a positive number';
    } else if (parseInt(formData.pages) > 10000) {
      newErrors.pages = 'Pages must be less than 10,000';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    try {
      setLoading(true);
      if (id) {
        await api.updateBook(id, formData);
      } else {
        await api.createBook(formData);
      }
      navigate('/');
    } catch (error) {
      alert('Error saving book. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <button onClick={() => navigate('/')} className="btn-back">
        ← Back to List
      </button>
      
      <div className="form-container">
        <div className="form-header">
          <h1 className="form-title">
            {id ? '✏️ Edit Book' : '➕ Add New Book'}
          </h1>
          <p className="form-subtitle">
            {id ? 'Update book information' : 'Fill in the details below to add a new book'}
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="book-form" noValidate>
          <div className="form-group">
            <label htmlFor="title">
              Title <span className="required">*</span>
            </label>
            <input
              id="title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className={errors.title ? 'error' : ''}
              placeholder="Enter book title"
            />
            {errors.title && <span className="error-text">⚠️ {errors.title}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="author">
              Author <span className="required">*</span>
            </label>
            <input
              id="author"
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              className={errors.author ? 'error' : ''}
              placeholder="Enter author name"
            />
            {errors.author && <span className="error-text">⚠️ {errors.author}</span>}
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="publisher">
                Publisher <span className="required">*</span>
              </label>
              <input
                id="publisher"
                type="text"
                name="publisher"
                value={formData.publisher}
                onChange={handleChange}
                className={errors.publisher ? 'error' : ''}
                placeholder="Enter publisher name"
              />
              {errors.publisher && <span className="error-text">⚠️ {errors.publisher}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="publishedDate">
                Published Date <span className="required">*</span>
              </label>
              <input
                id="publishedDate"
                type="date"
                name="publishedDate"
                value={formData.publishedDate}
                onChange={handleChange}
                className={errors.publishedDate ? 'error' : ''}
                max={new Date().toISOString().split('T')[0]}
              />
              {errors.publishedDate && <span className="error-text">⚠️ {errors.publishedDate}</span>}
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="isbn">
                ISBN <span className="required">*</span>
              </label>
              <input
                id="isbn"
                type="text"
                name="isbn"
                value={formData.isbn}
                onChange={handleChange}
                className={errors.isbn ? 'error' : ''}
                placeholder="978-3-16-148410-0"
              />
              {errors.isbn && <span className="error-text">⚠️ {errors.isbn}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="pages">
                Pages <span className="required">*</span>
              </label>
              <input
                id="pages"
                type="number"
                name="pages"
                value={formData.pages}
                onChange={handleChange}
                className={errors.pages ? 'error' : ''}
                placeholder="Enter number of pages"
                min="1"
                max="10000"
              />
              {errors.pages && <span className="error-text">⚠️ {errors.pages}</span>}
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="description">
              Description <span className="required">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className={errors.description ? 'error' : ''}
              placeholder="Enter book description (minimum 10 characters)"
              rows="6"
            />
            {errors.description && <span className="error-text">⚠️ {errors.description}</span>}
            <small className="char-count">
              {formData.description.length} characters
            </small>
          </div>
          
          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="btn-cancel"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-submit"
            >
              {loading ? (
                <>
                  <span className="btn-spinner"></span>
                  Saving...
                </>
              ) : (
                <>{id ? '💾 Update Book' : '✅ Add Book'}</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BookForm;