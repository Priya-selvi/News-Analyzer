import React from 'react';
import axios from 'axios';

function NewsCard({ article }) {
  const handleFavorite = async () => {
    try {
      await axios.post('http://localhost:5000/api/favorites', article);
      alert('Added to favorites!');
    } catch {
      alert('Failed to add to favorites');
    }
  };

  return (
    <div className="news-card">
      <img src={article.urlToImage || 'https://via.placeholder.com/300'} alt="" />
      <div className="news-content">
        <h3>{article.title}</h3>
        <p>{article.description}</p>
        <p className={`sentiment ${article.sentiment.toLowerCase()}`}>Sentiment: {article.sentiment}</p>
        <div className="actions">
          <button onClick={() => window.open(article.url || article.link, '_blank')} className="read-more-btn">Read More</button>
          <button onClick={handleFavorite}>⭐ Add Favorite</button>
        </div>
      </div>
    </div>
  );
}

export default NewsCard;
