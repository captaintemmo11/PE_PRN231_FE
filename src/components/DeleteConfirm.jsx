import React, { useState } from 'react';
import api from '../api';

export default function DeleteConfirm({ movie, onCancel, onDeleted }){
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/movies/${movie.id}`);
      onDeleted();
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="card max-w-md mx-auto p-6 z-50">
      <div className="flex items-start gap-3">
        <div className="p-3 bg-red-50 rounded-full text-red-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01M4.5 9.5l1.5 9A2 2 0 008 20h8a2 2 0 001.98-1.5l1.52-9" />
          </svg>
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold">Delete Movie</h3>
          <p className="text-sm text-gray-600">Are you sure you want to delete this movie from your watchlist? This action cannot be undone.</p>

          <div className="mt-4 flex gap-3">
            <button onClick={handleDelete} disabled={deleting} className="bg-red-600 text-white px-4 py-2 rounded">
              {deleting ? 'Deleting...' : 'Delete'}
            </button>
            <button onClick={onCancel} className="bg-gray-100 px-4 py-2 rounded">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}
