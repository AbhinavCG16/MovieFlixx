import React from 'react';

export default function GenreFilter({ genres, setFilterGenre }) {
  return (
    <select className="filter-select" onChange={(e) => setFilterGenre(e.target.value)}>
      <option value="">All Genres</option>
      {genres.map((g, i) => <option key={i} value={g}>{g}</option>)}
    </select>
  );
}
