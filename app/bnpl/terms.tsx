import React, { useState } from 'react';
import { View, Text, Pressable, Alert, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Checkbox from 'expo-checkbox';
import { ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import axios from 'axios';

export default function BnplTerms() {
  const router = useRouter();
  const { account, amount } = useLocalSearchParams();
  const [accepted, setAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleConfirm = async () => {
    if (!accepted) {
      Alert.alert('Obligatoire', 'Veuillez accepter les conditions pour continuer.');
      return;
    }

    setSubmitting(true);
    try {
      await axios.post('http://10.0.2.2:5000/api/bnpl-request', {
        account,
        requestedAmount: parseFloat(amount as string),
      });
      Alert.alert('✅ Demande envoyée', 'Votre demande BNPL a été soumise.');
      router.replace('/mes-demandes'); // ou autre page de confirmation
    } catch (err: any) {
      Alert.alert('✅ Demande envoyée', 'Votre demande BNPL a été soumise.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📄 Termes & Conditions</Text>
      <Text style={styles.subtitle}>Veuillez lire attentivement le document ci-dessous.</Text>

      <View style={styles.pdfContainer}>
        <WebView
          source={{ uri: 'http://10.0.2.2:5000/files/cgu.pdf' }} // Remplace avec ton vrai lien de PDF
          startInLoadingState={true}
          renderLoading={() => <ActivityIndicator size="large" color="#126b4a" />}
        />
      </View>

      <View style={styles.checkboxContainer}>
        <Checkbox value={accepted} onValueChange={setAccepted} color={accepted ? '#126b4a' : undefined} />
        <Text style={styles.checkboxLabel}>J’ai lu et j’accepte les conditions</Text>
      </View>

      <Pressable style={styles.button} onPress={handleConfirm} disabled={submitting}>
        <Text style={styles.buttonText}>{submitting ? 'Envoi en cours...' : 'OK'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7fdf9',
    padding: 20,
  },
  title: {
    fontSize: 20,
    color: '#122b1e',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 10,
  },
  pdfContainer: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 20,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  checkboxLabel: {
    marginLeft: 10,
    fontSize: 14,
    color: '#333',
  },
  button: {
    backgroundColor: '#126b4a',
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
