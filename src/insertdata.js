import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './styles/insertdata.css';

const InsertdataPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Extract the movie data from state
  const movie = location?.state?.movie;

  // If the movie data is not found, display a message and allow the user to navigate back
  if (!movie) {
    return (
      <div>
        <p>Movie data not found. Please go back.</p>
        <button onClick={() => navigate('/retrieve')}>Back to List</button>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <h1>{movie.title}</h1>
      <p>{movie.description}</p>
      <p><strong>Genre:</strong> {movie.genre}</p>
      <p><strong>Duration:</strong> {movie.duration} mins</p>
      <p><strong>Release Date:</strong> {new Date(movie.releasedate).toLocaleDateString()}</p>
      <button onClick={() => navigate('/retrieve')}>Back to List</button>
    </div>
  );
};

export default InsertdataPage;
