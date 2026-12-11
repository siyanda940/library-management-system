
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

function BookCard({ book }) {
  const { readingList, addBook, removeBook } = useReadingList();

  const isSaved = readingList.some((item) => item.id === book.id);

  function handleReadingList() {
    if (isSaved) {
      removeBook(book.id);
    } else {
      addBook(book);
    }
  }

  return (
    <article className="book-card">
      <div className="book-cover">
        <span>📚</span>
      </div>

      <div className="book-info">
        <h3>{book.title}</h3>

        <p>By {book.author}</p>

        <p className="book-genre">
          {book.genre?.name || 'Uncategorized'}
        </p>

        <p>
          {book.available ? 'Available' : 'Unavailable'}
        </p>

        <Link to={`/books/${book.id}`}>
          View Details
        </Link>

        <button type="button" onClick={handleReadingList}>
          {isSaved ? 'Remove from Reading List' : 'Add to Reading List'}
        </button>
      </div>
    </article>
  );
}

export default BookCard;
