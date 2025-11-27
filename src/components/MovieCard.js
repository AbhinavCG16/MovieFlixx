import React from 'react';

export default function MovieCard({ movie, onEdit, onDelete }) {
  return (
    <div className="movie-card">
      {movie.poster 
        ? <img className="poster" src={movie.poster} alt={movie.title} />
        : <div className="no-poster">No Poster</div>
      }

      <div className="card-body">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'start', gap:8}}>
          <div>
            <div className="card-title">{movie.title}</div>
            <div className="card-meta">{movie.genre} • {movie.year}</div>
          </div>
          <div style={{textAlign:'right'}}>
            <div className="badge" style={{background:'rgba(0,0,0,0.35)'}}>Rating</div>
            <div style={{fontWeight:800, marginTop:6}}>{movie.rating || 'N/A'}</div>
          </div>
        </div>

        <div className="card-actions">
          <button className="small-btn small-edit" onClick={onEdit}>Edit</button>
          <button className="small-btn small-delete" onClick={onDelete}>Delete</button>
        </div>
      </div>
    </div>
  );
}
