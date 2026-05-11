import { useState, useEffect } from 'react';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Favorite = {
  _id: string;
  beneficiaryId: string;
  beneficiaryName: string;
  amount: number;
  motif: string;
};

export function useFavoritesViewModel() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    const token = await AsyncStorage.getItem('token');
    try {
      const res = await axios.get('http://<TON_IP>:5000/api/favorites', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFavorites(res.data);
    } catch (err) {
      console.error('Fetch favorites error', err);
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = async (id: string) => {
    const token = await AsyncStorage.getItem('token');
    await axios.delete(`http://<TON_IP>:5000/api/favorites/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setFavorites((prev) => prev.filter((f) => f._id !== id));
  };

  useEffect(() => { fetchFavorites(); }, []);

  return { favorites, loading, removeFavorite };
}
