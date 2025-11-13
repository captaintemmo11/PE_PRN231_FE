import React, { useEffect, useState } from 'react';
import api from '../api';

const GENRES = ['','Action','Comedy','Drama','Horror','Romance','Sci-Fi','Thriller'];

export default function MovieForm({ movie, onClose, onSaved }){
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [rating, setRating] = useState('');
  const [posterUrl, setPosterUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(()=>{
    if (movie) {
      setTitle(movie.title || '');
      setGenre(movie.genre || '');
      setRating(movie.rating || '');
      setPosterUrl(movie.posterUrl || '');
      setError('');
    } else {
      setTitle(''); setGenre(''); setRating(''); setPosterUrl(''); setError('');
    }
  }, [movie]);

  function validate(){
    if (!title.trim()) { setError('Title is required'); return false; }
    if (rating && !(Number(rating) >=1 && Number(rating) <=5)) { setError('Rating must be 1-5'); return false; }
    if (posterUrl && !/^https?:\/\//.test(posterUrl)) { setError('Poster must be a valid URL'); return false; }
    return true;
  }

  const handleSave = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      if (movie) {
        await api.put(`/movies/${movie.id}`, { title, genre, rating, posterUrl });
      } else {
        await api.post('/movies', { title, genre, rating, posterUrl });
      }
      onSaved();
    } catch (err) {
      console.error(err);
      setError('Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card w-[720px] mx-auto p-6 z-50">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">{movie ? 'Edit Movie' : 'Add Movie'}</h2>
        <button onClick={onClose} className="text-gray-500">✕</button>
      </div>

      {error && <div className="mb-3 text-red-600">{error}</div>}

      <div className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Movie Title *</label>
          <input value={title} onChange={e=>setTitle(e.target.value)} className="w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm mb-1">Genre</label>
          <select value={genre} onChange={e=>setGenre(e.target.value)} className="w-full border rounded px-3 py-2">
            <option value="">Select a genre</option>
            {GENRES.filter(Boolean).map(g=> <option key={g} value={g}>{g}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm mb-1">Rating (1-5)</label>
          <select value={rating} onChange={e=>setRating(e.target.value)} className="w-full border rounded px-3 py-2">
            <option value="">No rating</option>
            {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} Stars</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm mb-1">Poster URL</label>
          <input value={posterUrl} onChange={e=>setPosterUrl(e.target.value)} placeholder="https://example.com/poster.jpg" className="w-full border rounded px-3 py-2" />
        </div>

        <div className="flex gap-4 mt-4">
          <button onClick={handleSave} disabled={saving} className="bg-blue-600 text-white px-6 py-2 rounded">
            {saving ? 'Saving...' : movie ? 'Save Changes' : 'Save Movie'}
          </button>
          <button onClick={onClose} className="bg-gray-100 px-6 py-2 rounded">Cancel</button>
        </div>
      </div>
    </div>
  );
}
