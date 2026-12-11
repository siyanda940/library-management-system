
import { useState, useEffect, useCallback } from 'react';
import SearchBar from '../components/SearchBar.jsx';
import BookGrid from '../components/BookGrid.jsx';

function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [genres, setGenres] = useState([]);
  const [genreError, setGenreError] = useState('');

  const handleSearch = useCallback((value) => {
    setSearch(value);
  }, []);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/genres`
        );

        if (!response.ok) {
          throw new Error('Could not load genres.');
        }

        const result = await response.json();
        setGenres(result);
      } catch (error) {
        setGenreError(error.message);
      }
    };

    fetchGenres();
  }, []);

  return (
    <main className="home-page">
      <h1>Library Catalogue</h1>
      <p>Explore our collection of books.</p>

      <div className="catalogue-filters">
        <SearchBar onSearch={handleSearch} />

        <select
          value={genreId}
          onChange={(e) => setGenreId(e.target.value)}
          aria-label="Filter by genre"
        >
          <option value="">All Genres</option>

          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>
      </div>

      {genreError && <p>{genreError}</p>}

      <BookGrid genreId={genreId} search={search} />
    </main>
  );
}

export default HomePage;
