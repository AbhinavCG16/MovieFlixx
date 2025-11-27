import React, { useEffect, useState } from 'react';
import './App.css';
import SearchMovies from './components/SearchMovies';
import MovieForm from './components/MovieForm';
import GenreFilter from './components/GenreFilter';
import MovieList from './components/MovieList';

function App(){
  // all movies (persisted)
  const [movies, setMovies] = useState([]);
  const [filterGenre, setFilterGenre] = useState('');
  const [editIndex, setEditIndex] = useState(null);

  // load from localStorage on mount
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('movies')) || [];
      setMovies(saved);
    } catch {
      setMovies([]);
    }
  }, []);

  // save whenever movies change
  useEffect(() => {
    localStorage.setItem('movies', JSON.stringify(movies));
  }, [movies]);

  // add or update
  const addMovie = (movie) => {
    if (editIndex !== null) {
      const copy = [...movies];
      copy[editIndex] = movie;
      setMovies(copy);
      setEditIndex(null);
    } else {
      setMovies(prev => [...prev, movie]);
    }
  };

  const deleteMovie = (index) => {
    const copy = [...movies];
    copy.splice(index,1);
    setMovies(copy);
    // if deleting the currently edited item -> clear editIndex
    if (editIndex === index) setEditIndex(null);
  };

  const editMovie = (index) => {
    setEditIndex(index);
    // scroll into view (optional)
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // computed
  const genres = Array.from(new Set(movies.map(m => m.genre || 'Unknown')));
  const filtered = filterGenre ? movies.filter(m => m.genre === filterGenre) : movies;

  return (
    <div className="container">
      <div className="header">
        <div className="logo">MFLX</div>
        <div>
          <div className="title">MovieFlix</div>
          <div className="subtitle">Search, save, edit and manage your movie collection</div>
        </div>
      </div>

      <div className="top">
        <SearchMovies addMovie={addMovie} movies={movies} />
        <MovieForm addMovie={addMovie} editMovie={editIndex !== null ? movies[editIndex] : null} />
      </div>

      <div className="filter-row">
        <div style={{fontWeight:700}}>Your Movies — {filtered.length}</div>
        <div style={{display:'flex', gap:12, alignItems:'center'}}>
          <GenreFilter genres={genres} setFilterGenre={setFilterGenre} />
          <button className="btn btn-ghost" onClick={() => {
            // quick export (download JSON)
            const data = JSON.stringify(movies, null, 2);
            const blob = new Blob([data], {type:'application/json'});
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'movies.json';
            a.click();
            URL.revokeObjectURL(url);
          }}>Export</button>
        </div>
      </div>

      <MovieList movies={filtered} editMovie={editMovie} deleteMovie={deleteMovie} />
    </div>
  );
}

export default App;
