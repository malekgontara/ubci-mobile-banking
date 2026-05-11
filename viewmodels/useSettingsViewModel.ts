import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

export function useSettingsViewModel() {
  const [alertSolde, setAlertSolde] = useState(true);
  const [alertSecurity, setAlertSecurity] = useState(false);
  const [alertActivity, setAlertActivity] = useState(true);

  const fetchSettings = async () => {
    const token = await AsyncStorage.getItem('token');
    try {
      const res = await axios.get('http://<TON_IP>:5000/api/settings', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = res.data;
      setAlertSolde(data.alertSolde);
      setAlertSecurity(data.alertSecurity);
      setAlertActivity(data.alertActivity);
    } catch (err) {
      console.error('Erreur chargement paramètres:', err);
    }
  };

  const saveSetting = async (key: string, value: boolean) => {
    const token = await AsyncStorage.getItem('token');
    await axios.put(
      `http://<TON_IP>:5000/api/settings`,
      { [key]: value },
      { headers: { Authorization: `Bearer ${token}` } }
    );
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  return {
    alertSolde,
    setAlertSolde: (val: boolean) => {
      setAlertSolde(val);
      saveSetting('alertSolde', val);
    },
    alertSecurity,
    setAlertSecurity: (val: boolean) => {
      setAlertSecurity(val);
      saveSetting('alertSecurity', val);
    },
    alertActivity,
    setAlertActivity: (val: boolean) => {
      setAlertActivity(val);
      saveSetting('alertActivity', val);
    },
  };
}
