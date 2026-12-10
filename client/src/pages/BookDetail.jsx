
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

function BookDetail() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/books/${id}`
        );

        if (!response.ok) {
          throw new Error('Book not found.');
        }

        const result = await response.json();
        setBook(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  if (loading) return <p>Loading book details...</p>;
  if (error) return <p>{error}</p>;
  if (!book) return <p>Book not found.</p>;

  return (
    <main className="book-detail">
      <Link to="/">← Back to Catalogue</Link>

      <h1>{book.title}</h1>
      <h3>By {book.author}</h3>

      <p><strong>ISBN:</strong> {book.isbn}</p>

      <p>
        <strong>Genre:</strong> {book.genre?.name || 'Uncategorized'}
      </p>

      <p>
        <strong>Description:</strong>{' '}
        {book.description || 'No description available.'}
      </p>

      <p>
        <strong>Published:</strong>{' '}
        {book.publishedAt || 'Not specified'}
      </p>

      <p>
        <strong>Total Copies:</strong> {book.totalCopies}
      </p>

      <p>
        <strong>Availability:</strong>{' '}
        {book.available ? 'Available' : 'Unavailable'}
      </p>
    </main>
  );
}

export default BookDetail;
