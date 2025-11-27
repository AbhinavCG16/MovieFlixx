import React from 'react';
import MovieCard from './MovieCard';

export default function MovieList({ movies, editMovie, deleteMovie }) {
  if (!movies || movies.length === 0) {
    return <div style={{padding:16, color:'#9aa4b2'}}>No movies yet — add or search one!</div>
  }
  return (
    <div className="movie-grid">
      {movies.map((m, idx) => (
        <MovieCard key={idx} movie={m} onEdit={() => editMovie(idx)} onDelete={() => deleteMovie(idx)} />
      ))}
    </div>
  );
}
