import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'https://pe-prn232-be-4qhi.onrender.com';

export default axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
});
