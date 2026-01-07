import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/favorites')
      .then(res => setFavorites(res.data));
  }, []);

  const removeFav = (id) => {
    axios.delete(`http://localhost:5000/api/favorites/${id}`)
      .then(() => setFavorites(favorites.filter(f => f._id !== id)));
  };

  return (
    <div className="container">
      <h2 className="page-title">⭐ My Favorites</h2>
      <div className="news-grid">
        {favorites.map((f) => (
          <div className="news-card" key={f._id}>
            <img src={f.urlToImage || 'https://via.placeholder.com/300'} alt="" />
            <div className="news-content">
              <h3>{f.title}</h3>
              <p>{f.description}</p>
              <p className={`sentiment ${f.sentiment.toLowerCase()}`}>Sentiment: {f.sentiment}</p>
              <div className="actions">
                <button onClick={() => window.open(f.url || f.link, '_blank')} className="read-more-btn">Read More</button>
                <button className="remove" onClick={() => removeFav(f._id)}>🗑 Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;
