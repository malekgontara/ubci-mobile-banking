import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useEffect, useState } from 'react';

type Request = {
  type: string;
  status: string;
  date: string;
};

export function useHomeViewModel() {
  const [clientName, setClientName] = useState('Client');
  const [balance, setBalance] = useState('10000 TND');
  const [requests, setRequests] = useState<Request[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchClientData = async () => {
    try {
      const name = await AsyncStorage.getItem('clientName');
      if (name) setClientName(name);

      const token = await AsyncStorage.getItem('token');
      const res = await axios.get('http://<TON_IP>:5000/api/home', {
        headers: { Authorization: `Bearer ${token}` },
      });

      setBalance(`${res.data.balance} TND`);
      setRequests(res.data.requests);
    } catch (err) {
      console.error('Erreur lors du chargement des données client:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClientData();
  }, []);

  return { clientName, balance, requests, loading };
}
