import mongoose from 'mongoose';

const favoriteSchema = new mongoose.Schema({
  title: String,
  description: String,
  url: String,
  link: String,
  urlToImage: String,
  sentiment: String,
});

export default mongoose.model('Favorite', favoriteSchema);
