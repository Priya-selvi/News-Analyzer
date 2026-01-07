import Favorite from '../models/Favorite.js';

export const getFavorites = async (req, res) => {
  const favorites = await Favorite.find();
  res.json(favorites);
};

export const addFavorite = async (req, res) => {
  const newFav = new Favorite(req.body);
  await newFav.save();
  res.json({ message: 'Added to favorites', newFav });
};

export const removeFavorite = async (req, res) => {
  await Favorite.findByIdAndDelete(req.params.id);
  res.json({ message: 'Removed from favorites' });
};
