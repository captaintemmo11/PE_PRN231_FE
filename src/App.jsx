import React, { useEffect, useState } from 'react';
import api from './api';
import MovieList from './components/MovieList';
import MovieForm from './components/MovieForm';
import DeleteConfirm from './components/DeleteConfirm';

const GENRES = ['All Genres','Action','Comedy','Drama','Horror','Romance','Sci-Fi','Thriller'];

export default function App(){
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState('');
  const [genre, setGenre] = useState('All Genres');
  const [sort, setSort] = useState('title'); // title | rating | createdAt
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const res = await api.get('/movies');
      let data = res.data?.data || [];
      // filter by genre
      if (genre && genre !== 'All Genres') data = data.filter(m => m.genre === genre);
      // search by title (client-side)
      if (q) {
        const ql = q.toLowerCase();
        data = data.filter(m => m.title && m.title.toLowerCase().includes(ql));
      }
      // sort
      if (sort === 'title') data.sort((a,b)=> (a.title||'').localeCompare(b.title||''));
      else if (sort === 'rating') data.sort((a,b)=> (b.rating||0) - (a.rating||0));
      else if (sort === 'createdAt') data.sort((a,b)=> {
        const da = a.createdAt?.seconds ? a.createdAt.seconds : 0;
        const db = b.createdAt?.seconds ? b.createdAt.seconds : 0;
        return db - da;
      });
      setMovies(data);
    } catch (err){
      console.error(err);
      alert('Could not fetch movies');
    } finally {
      setLoading(false);
    }
  };

  useEffect(()=>{ fetchMovies(); }, []);

  const onAdd = ()=>{ setEditing(null); setShowForm(true); };
  const onEdit = (movie)=> { setEditing(movie); setShowForm(true); };
  const onDeleteConfirm = (movie)=> { setDeleteTarget(movie); };

  const handleSaved = ()=>{ setShowForm(false); fetchMovies(); };
  const handleDeleted = ()=>{ setDeleteTarget(null); fetchMovies(); };

  return (
    <div className="min-h-screen">
      <header className="bg-white shadow-sm py-3">
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
          <h1 className="text-lg font-semibold">My Movie Watchlist</h1>
          <button onClick={onAdd} className="bg-blue-600 text-white px-4 py-2 rounded">Add Movie</button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="bg-white p-4 rounded shadow-sm mb-6 flex gap-3 items-center">
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search movies..."
            className="flex-1 border rounded px-3 py-2" />
          <select value={genre} onChange={e=>setGenre(e.target.value)} className="border rounded px-3 py-2">
            {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
          <select value={sort} onChange={e=>setSort(e.target.value)} className="border rounded px-3 py-2">
            <option value="title">Sort by Title</option>
            <option value="rating">Sort by Rating</option>
            <option value="createdAt">Sort by Date Added</option>
          </select>
          <button onClick={fetchMovies} className="bg-gray-100 px-3 py-2 rounded">Refresh</button>
        </div>

        <MovieList movies={movies} loading={loading} onEdit={onEdit} onDelete={onDeleteConfirm} />

        { showForm && <div className="modal-backdrop">
          <MovieForm movie={editing} onClose={()=>setShowForm(false)} onSaved={handleSaved} />
        </div> }

        { deleteTarget && <div className="modal-backdrop">
          <DeleteConfirm movie={deleteTarget} onCancel={()=>setDeleteTarget(null)} onDeleted={handleDeleted} />
        </div> }
      </main>
    </div>
  );
}
