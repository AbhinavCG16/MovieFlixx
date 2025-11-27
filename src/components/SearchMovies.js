import React, { useState } from 'react';
import SearchResultCard from './SearchResultCard';

/**
 * IMPORTANT: Put your OMDb API key below
 */
const API_KEY = 'f35fbc7c'; // ← <<< REPLACE THIS with your OMDb key
const BASE = `https://www.omdbapi.com/?apikey=${API_KEY}`;

export default function SearchMovies({ addMovie, movies }) {
  const [q, setQ] = useState('');
  const [results, setResults] = useState([]); // array of objects; api items or local items
  const [loading, setLoading] = useState(false);
  const [source, setSource] = useState('idle'); // 'idle' | 'local' | 'api'

  const handleSearch = async () => {
    const term = q.trim();
    if (!term) return;

    // 1) Search saved movies first (case-insensitive substring match)
    const localMatches = (movies || []).filter(m =>
      (m.title || '').toLowerCase().includes(term.toLowerCase())
    );

    if (localMatches.length > 0) {
      // Show saved (local) matches — mark them with _source = 'local'
      setResults(localMatches.map(m => ({ ...m, _source: 'local' })));
      setSource('local');
      return;
    }

    // 2) If no local matches -> fetch from OMDb API
    setLoading(true);
    try {
      const res = await fetch(`${BASE}&s=${encodeURIComponent(term)}&type=movie`);
      const data = await res.json();
      if (data && data.Search && Array.isArray(data.Search)) {
        // Map API search results and tag them with _source = 'api'
        const mapped = data.Search.map(item => ({ ...item, _source: 'api' }));
        setResults(mapped);
        setSource('api');
      } else {
        setResults([]);
        setSource('api');
      }
    } catch (e) {
      console.error('OMDb search failed', e);
      setResults([]);
      setSource('api');
    }
    setLoading(false);
  };

  // Fetch full details for an imdbID and add to saved movies
  const addFullByImdb = async (imdbID) => {
    if (!imdbID) return;
    try {
      const res = await fetch(`${BASE}&i=${imdbID}&plot=short`);
      const info = await res.json();
      if (info && info.Title) {
        addMovie({
          title: info.Title,
          year: info.Year,
          genre: info.Genre?.split(',')[0]?.trim() || 'Unknown',
          poster: info.Poster && info.Poster !== 'N/A' ? info.Poster : '',
          rating: info.imdbRating && info.imdbRating !== 'N/A' ? info.imdbRating : 'N/A',
          imdbID: info.imdbID,
        });
      }
    } catch (e) {
      console.error('Add by imdb failed', e);
    }
  };

  return (
    <div className="search-panel">
      <div className="search-bar">
        <input
          className="search-input"
          placeholder="Search movies — first checks your library, then OMDb"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(); }}
        />
        <button className="search-button" onClick={handleSearch}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      <div className="search-results">
        {source === 'idle' && <div style={{color:'#9aa4b2'}}>Type a title and press Search — saved movies checked first.</div>}
        {source === 'local' && results.length === 0 && <div style={{color:'#9aa4b2'}}>No saved matches.</div>}
        {source === 'api' && !loading && results.length === 0 && <div style={{color:'#9aa4b2'}}>No results from OMDb.</div>}

        {results.map((r, i) => (
          <SearchResultCard
            key={r.imdbID || `${r.title}-${i}`}
            movie={r}
            source={r._source}
            onAddFull={addFullByImdb}
          />
        ))}
      </div>
    </div>
  );
}

