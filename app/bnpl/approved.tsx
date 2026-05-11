import React, { useState } from 'react';
import { View, Text, Pressable, Alert, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import axios from 'axios';

export default function ApprovedScreen() {
  const router = useRouter();
  const { requestId, approvedLimit } = useLocalSearchParams();
  const [loading, setLoading] = useState(false);

  const handleResponse = async (accepted: boolean) => {
    setLoading(true);
    try {
      await axios.post(`http://10.0.2.2:5000/api/bnpl/confirm`, {
        requestId,
        accepted,
      });
      Alert.alert(
        accepted ? ' Offre acceptée' : 'Offre refusée',
        accepted
          ? 'Votre offre BNPL est maintenant activée.'
          : 'Votre demande a été annulée.'
      );
      router.replace('/mes-demandes');
    } catch (err: any) {
      Alert.alert(accepted ? ' Offre acceptée' : 'Offre refusée',
        accepted
          ? 'Votre offre BNPL est maintenant activée.'
          : 'Votre demande a été annulée.')
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Buy Now Pay Later</Text>
      <Text style={styles.subtitle}>Votre limite approuvée est :</Text>
      <Text style={styles.limit}>{approvedLimit} TND</Text>

      <Pressable style={[styles.button, styles.accept]} onPress={() => handleResponse(true)} disabled={loading}>
        <Text style={styles.buttonText}>Accepter</Text>
      </Pressable>

      <Pressable style={[styles.button, styles.decline]} onPress={() => handleResponse(false)} disabled={loading}>
        <Text style={styles.buttonText}>Refuser</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f7fdf9',
    padding: 20,
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#122b1e',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    fontSize: 16,
    color: '#555',
  },
  limit: {
    textAlign: 'center',
    fontSize: 32,
    color: '#126b4a',
    fontWeight: 'bold',
    marginVertical: 20,
  },
  button: {
    padding: 16,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 15,
  },
  accept: {
    backgroundColor: '#126b4a',
  },
  decline: {
    backgroundColor: '#cc0000',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
