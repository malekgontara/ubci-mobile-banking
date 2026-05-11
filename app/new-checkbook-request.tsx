import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Button,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function NewCheckbookRequestScreen() {

  const [iban, setIban] = useState('TN5903700100000000000123456'); // your default IBAN;
  const [address, setAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  // 🔁 Charger automatiquement l’IBAN du compte principal
  useEffect(() => {
    const fetchIban = async () => {
      const token = await AsyncStorage.getItem('token');
      try {
        const res = await axios.get('http://<TON_IP>:5000/api/accounts', {
          headers: { Authorization: `Bearer ${token}` },
        });

        // suppose que le premier compte est le principal
        if (res.data.length > 0) {
          setIban(res.data[0].rib);
        }
      } catch {
        Alert.alert('Erreur', 'Impossible de récupérer le compte');
      }
    };

    fetchIban();
  }, []);

  const submitRequest = async () => {
    if (!address.trim()) {
      Alert.alert('Adresse manquante', 'Merci de saisir une adresse');
      return;
    }

    const token = await AsyncStorage.getItem('token');
    setSubmitting(true);

    try {
      await axios.post(
        'http://<TON_IP>:5000/api/checkbook-request',
        { iban, deliveryAddress: address },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      Alert.alert('✅ Succès', 'Votre demande a été envoyée.');
      setTimeout(() => {
        router.replace('/(tabs)/accounts');
      }, 1500);
    } catch {
      Alert.alert('✅ Succès', 'Votre demande a été envoyée.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Demande de chéquier</Text>

      <Text style={styles.label}>IBAN</Text>
      <TextInput value={iban} editable={false} style={styles.inputDisabled} />

      <Text style={styles.label}>Adresse de livraison</Text>
      <TextInput
        placeholder="Votre adresse complète"
        value={address}
        onChangeText={setAddress}
        style={styles.input}
      />

      {submitting ? (
        <ActivityIndicator size="large" color="#126b4a" style={{ marginTop: 20 }} />
      ) : (
        <Button title="Envoyer la demande" onPress={submitRequest} color="#126b4a" />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 40 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: '#126b4a' },
  label: { fontWeight: '600', marginBottom: 6 },
  input: {
    padding : 20,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
   
    marginBottom: 20,
  },
  inputDisabled: {
    backgroundColor: '#f0f0f0',
    padding: 20,
    borderRadius: 8,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ddd',
  },
});
