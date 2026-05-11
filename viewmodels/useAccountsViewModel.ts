import { useEffect, useState } from 'react';
import axios from 'axios';

export type Account = {
  _id: string;
  type: string;
  balance: string;
  rib: string;
  cardType: string;
  transactions: { label: string; amount: number }[];
  history: { title: string; date: string; amount: string }[];
};

export function useAccountsViewModel() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAccounts = async () => {
    try {
      const res = await axios.get('http://<YOUR_IP>:5000/api/accounts');
      setAccounts(res.data);
    } catch (error) {
      console.error('Erreur lors du chargement des comptes', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  return { accounts, loading };
}
