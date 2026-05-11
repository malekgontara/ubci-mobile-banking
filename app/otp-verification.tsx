import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  StyleSheet,
} from 'react-native';
import axios from 'axios';
import { useLocalSearchParams, useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function OtpVerificationScreen() {
  const [code, setCode] = useState('');
  const router = useRouter();

  // ✅ extraction des paramètres avec typage clair
  const params = useLocalSearchParams();
  const phone = params.phone as string;
  const purpose = params.purpose as string;
  const next = params.next as string | undefined;

  const handleVerify = async () => {
    try {
      const res = await axios.post('http://<TON_IP>:5000/api/verify/check-otp', {
        phone,
        code,
        purpose,
      });

      if (res.data.verified) {
        Alert.alert('Succès', 'Code vérifié');

        // ✅ Stocke le token JWT si fourni
        if (res.data.token) {
          await AsyncStorage.setItem('token', res.data.token);
        }

        // ✅ Redirection dynamique
        const nextPath = typeof next === 'string' ? next : '/(tabs)/home';
        router.replace(nextPath);
      } else {
        Alert.alert('Erreur', 'Code invalide');
      }
    } catch (err) {
      Alert.alert('Erreur serveur');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Saisissez le code OTP</Text>
      <Text style={styles.subtitle}>Code envoyé à {phone}</Text>

      <TextInput
        placeholder="Code"
        keyboardType="number-pad"
        value={code}
        onChangeText={setCode}
        style={styles.input}
      />

      <Button title="Vérifier" onPress={handleVerify} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    marginBottom: 20,
    fontSize: 14,
    color: '#555',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 16,
  },
});
