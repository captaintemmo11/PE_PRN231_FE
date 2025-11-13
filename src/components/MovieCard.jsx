import React from 'react';

function Stars({rating=0}){
  const n = Math.round(Number(rating) || 0);
  return (
    <div className="flex items-center gap-1 text-yellow-500">
      {Array.from({length:5}).map((_,i)=>(
        <svg key={i} xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 ${i < n ? '' : 'text-gray-300'}`} viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.166 3.58a1 1 0 00.95.69h3.771c.969 0 1.371 1.24.588 1.81l-3.048 2.21a1 1 0 00-.364 1.118l1.166 3.58c.3.921-.755 1.688-1.54 1.118l-3.048-2.21a1 1 0 00-1.176 0l-3.048 2.21c-.784.57-1.84-.197-1.54-1.118l1.166-3.58a1 1 0 00-.364-1.118L2.374 9.007c-.783-.57-.38-1.81.588-1.81h3.771a1 1 0 00.95-.69l1.166-3.58z"/>
        </svg>
      ))}
    </div>
  );
}

export default function MovieCard({ movie, onEdit, onDelete }){
  return (
    <div className="card overflow-hidden">
      <div className="h-40 bg-gray-200">
        {movie.posterUrl ? <img alt={movie.title} src={movie.posterUrl} className="w-full h-full object-cover" /> :
          <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>}
      </div>

      <div className="p-4">
        <h3 className="font-semibold">{movie.title}</h3>
        <p className="text-sm text-gray-500">{movie.genre || '—'}</p>
        <div className="mt-3 mb-4"><Stars rating={movie.rating} /></div>

        <div className="flex gap-3">
          <button onClick={onEdit} className="flex-1 border rounded py-2 text-sm">Edit</button>
          <button onClick={onDelete} className="flex-1 bg-red-100 text-red-600 rounded py-2 text-sm">Delete</button>
        </div>
      </div>
    </div>
  );
}
