import { useState, useEffect } from 'react';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Beneficiary = {
  _id: string;
  name: string;
  email: string;
  accountNumber: string;
  type: string;
};

export function useBeneficiariesViewModel() {
  const [list, setList] = useState<Beneficiary[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = async () => {
    const token = await AsyncStorage.getItem('token');
    try {
      const res = await axios.get('http://<TON_IP>:5000/api/beneficiaries', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setList(res.data);
    } catch (err) {
      console.error('Fetch beneficiaries error', err);
    } finally {
      setLoading(false);
    }
  };

  const add = async (b: Omit<Beneficiary,'_id'>) => {
    const token = await AsyncStorage.getItem('token');
    const res = await axios.post('http://<TON_IP>:5000/api/beneficiaries', b, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setList((prev) => [...prev, res.data]);
  };

  const remove = async (id: string) => {
    const token = await AsyncStorage.getItem('token');
    await axios.delete(`http://<TON_IP>:5000/api/beneficiaries/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setList((prev) => prev.filter((b) => b._id !== id));
  };

  useEffect(() => { fetch(); }, []);

  return { list, loading, add, remove };
}
