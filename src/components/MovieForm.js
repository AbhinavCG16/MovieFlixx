import React, { useState, useEffect } from 'react';

export default function MovieForm({ addMovie, editMovie }) {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [year, setYear] = useState('');
  const [poster, setPoster] = useState('');
  const [rating, setRating] = useState('');

  useEffect(() => {
    if (editMovie) {
      setTitle(editMovie.title || '');
      setGenre(editMovie.genre || '');
      setYear(editMovie.year || '');
      setPoster(editMovie.poster || '');
      setRating(editMovie.rating || '');
    } else {
      setTitle(''); setGenre(''); setYear(''); setPoster(''); setRating('');
    }
  }, [editMovie]);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!title || !year) return;
    addMovie({
      title: title.trim(),
      genre: genre.trim() || 'Unknown',
      year: String(year).trim(),
      poster: poster || '',
      rating: rating || 'N/A',
      imdbID: editMovie?.imdbID || null,
    });
  };

  return (
    <div className="form-panel">
      <form onSubmit={onSubmit}>
        <div className="form-row">
          <input className="input" placeholder="Movie Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input className="input" placeholder="Genre (comma separated allowed)" value={genre} onChange={(e) => setGenre(e.target.value)} />
        </div>
        <div className="form-row">
          <input className="input" placeholder="Year" value={year} onChange={(e) => setYear(e.target.value)} />
          <input className="input" placeholder="Poster URL (optional)" value={poster} onChange={(e) => setPoster(e.target.value)} />
        </div>
        <div className="form-row">
          <input className="input" placeholder="Rating (e.g. 8.3 or N/A)" value={rating} onChange={(e) => setRating(e.target.value)} />
          <div style={{display:'flex',gap:8}}>
            <button type="submit" className="btn btn-primary" style={{minWidth:140}}>{editMovie ? 'Update Movie' : 'Add Movie'}</button>
            <button type="button" onClick={() => {
              // clear fields
              setTitle(''); setGenre(''); setYear(''); setPoster(''); setRating('');
            }} className="btn btn-ghost">Clear</button>
          </div>
        </div>
      </form>
    </div>
  );
}
