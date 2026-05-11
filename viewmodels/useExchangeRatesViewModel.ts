import { useState, useEffect } from 'react';
import axios from 'axios';

export type Rates = Record<string, number>;

export function useExchangeRatesViewModel() {
  const [rates, setRates] = useState<Rates>({});
  const [date, setDate] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRates = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://<TON_IP>:5000/api/exchange-rates');
      setRates(res.data.rates);
      setDate(res.data.date);
    } catch (err: any) {
      console.error('Fetch rates error', err);
      setError('Échec de récupération des taux');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRates();
  }, []);

  return { rates, date, loading, error, refresh: fetchRates };
}
