import React from 'react';

export default function SearchResultCard({ movie, onAddFull, source }) {
  // source === 'local' -> movie is from saved list (has title/year/genre/poster/rating)
  // source === 'api'   -> movie is from OMDb "Search" endpoint (Title,Year,imdbID,Poster)

  if (source === 'local') {
    return (
      <div style={{display:'flex',alignItems:'center',gap:12, padding:10, borderRadius:8, background:'rgba(255,255,255,0.01)', border:'1px solid rgba(255,255,255,0.03)'}}>
        <img src={movie.poster ? movie.poster : ''} alt={movie.title} style={{height:72, width:52, objectFit:'cover', borderRadius:6, background:'#061021'}} />
        <div style={{flex:1}}>
          <div style={{fontWeight:700}}>{movie.title}</div>
          <div style={{color:'#9aa4b2', fontSize:13}}>{movie.year} • {movie.genre}</div>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:6}}>
          <button className="btn btn-ghost" style={{minWidth:90}} onClick={() => {
            // scroll to library area (movie grid)
            const top = document.querySelector('.movie-grid')?.getBoundingClientRect()?.top || 0;
            window.scrollTo({ top: window.scrollY + top - 80, behavior: 'smooth' });
          }}>Go to Library</button>
          <div style={{textAlign:'center', color:'#9aa4b2', fontSize:12}}>Saved</div>
        </div>
      </div>
    );
  }

  // API result card (from OMDb search)
  return (
    <div style={{display:'flex',alignItems:'center',gap:12, padding:10, borderRadius:8, background:'rgba(255,255,255,0.01)', border:'1px solid rgba(255,255,255,0.03)'}}>
      <img src={movie.Poster !== 'N/A' ? movie.Poster : ''} alt={movie.Title} style={{height:72, width:52, objectFit:'cover', borderRadius:6, background:'#061021'}} />
      <div style={{flex:1}}>
        <div style={{fontWeight:700}}>{movie.Title}</div>
        <div style={{color:'#9aa4b2', fontSize:13}}>{movie.Year}</div>
      </div>
      <button onClick={() => onAddFull(movie.imdbID)} className="btn btn-primary" style={{padding:'8px 10px', fontSize:13}}>Add</button>
    </div>
  );
}
