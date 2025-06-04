import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './styles/MovieListPage.css';

const MovieListPage = () => {
  const navigate = useNavigate();

  const [movies] = useState([
    {
      _id: '1',
      title: 'Inception',
      description: 'A mind-bending thriller by Christopher Nolan.',
      genre: 'Sci-Fi',
      duration: 148,
      releasedate: '2010-07-16',
    },
    {
      _id: '2',
      title: 'The Dark Knight',
      description: 'Batman faces the Joker in Gotham City.',
      genre: 'Action',
      duration: 152,
      releasedate: '2008-07-18',
    },
    {
      _id: '3',
      title: 'Interstellar',
      description: 'A journey through space and time to save humanity.',
      genre: 'Adventure',
      duration: 169,
      releasedate: '2014-11-07',
    },
  ]);

  const handleCardClick = (movie) => {
    navigate(`/insertdata/${movie._id}`, { state: { movie } });
  };

  const goToLogin = () => {
    navigate('/');
  };

  return (
    <div className="movie-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-center">
          <h2>🎬 MovieHub</h2>
        </div>
        <button className="login-button" onClick={goToLogin}>Logout</button>
      </nav>

      <h1 className="title">Movie List</h1>

      <div className="movie-grid">
        {movies.map((movie) => (
          <div
            key={movie._id}
            className="movie-card"
            onClick={() => handleCardClick(movie)}
          >
            <h2 className="movie-title">{movie.title}</h2>
            <p className="movie-description">{movie.description}</p>
            <p><strong>Genre:</strong> {movie.genre}</p>
            <p><strong>Duration:</strong> {movie.duration} mins</p>
            <p><strong>Release Date:</strong> {new Date(movie.releasedate).toLocaleDateString() || 'N/A'}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieListPage;
