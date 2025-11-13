import React from 'react';
import MovieCard from './MovieCard';

export default function MovieList({ movies, loading, onEdit, onDelete }){
  if (loading) return <div className="text-center py-10">Loading...</div>;
  if (!movies.length) return <div className="text-center py-10 text-gray-500">No movies yet.</div>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {movies.map(m => <MovieCard key={m.id} movie={m} onEdit={()=>onEdit(m)} onDelete={()=>onDelete(m)} />)}
    </div>
  );
}
