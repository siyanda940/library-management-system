import { useState } from 'react';
import { useReadingList } from '../context/ReadingListContext.jsx';

function ReadingListPage() {
  const { readingList, removeBook, clearList } = useReadingList();

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const submitBorrowRequest = async () => {
    const token = localStorage.getItem('token');

    if (!token) {
      setMessage('Please log in before submitting a borrow request.');
      return;
    }

    if (readingList.length === 0) {
      setMessage('Your reading list is empty.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/borrow-requests`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            bookIds: readingList.map((book) => book.id),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Could not submit borrow request.');
      }

      clearList();
      setMessage('Your borrow request was submitted successfully!');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container">
      <h1>My Reading List</h1>

      {readingList.length === 0 ? (
        <p>Your reading list is empty.</p>
      ) : (
        <>
          {readingList.map((book) => (
            <div key={book.id} className="reading-list-item">
              <div>
                <h3>{book.title}</h3>
                <p>{book.author}</p>
              </div>

              <button onClick={() => removeBook(book.id)}>
                Remove
              </button>
            </div>
          ))}

          <button onClick={submitBorrowRequest} disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Borrow Request'}
          </button>
        </>
      )}

      {message && <p role="status">{message}</p>}
    </main>
  );
}

export default ReadingListPage;