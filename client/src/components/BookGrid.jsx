
import { useEffect, useState } from 'react';
import BookCard from './BookCard.jsx';

function BookGrid({ genreId, search }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        setError('');

        const params = new URLSearchParams();
        params.append('limit', '100');

        if (genreId) params.append('genreId', genreId);
        if (search) params.append('search', search);

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/books?${params.toString()}`
        );

        if (!response.ok) {
          throw new Error('Failed to fetch books.');
        }

        const result = await response.json();

        setBooks(result.data);
      } catch (err) {
        setError(err.message || 'Something went wrong.');
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [genreId, search]);

  if (loading) {
    return <p>Loading books...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  if (books.length === 0) {
    return <p>No books found.</p>;
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookGrid;
