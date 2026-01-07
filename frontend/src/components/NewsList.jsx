import React, { useEffect, useState } from 'react';
import axios from 'axios';
import NewsCard from './NewsCard';
import Loader from './Loader';

function NewsList() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/api/news')
      .then(res => {
        setNews(res.data);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="container">
      <h2 className="page-title">📰 Latest News & Sentiment</h2>
      <div className="news-grid">
        {news.map((item, idx) => <NewsCard key={idx} article={item} />)}
      </div>
    </div>
  );
}

export default NewsList;
