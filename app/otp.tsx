import React, { useState, useEffect } from 'react';
import {
  View, TextInput, Text, Button, Alert, StyleSheet, TouchableOpacity,
} from 'react-native';
import axios from 'axios';

export default function OtpScreen() {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState<'send' | 'verify'>('send');
  const [timer, setTimer] = useState(0);

  // Minuterie de 60s après envoi d’OTP
  
  useEffect(() => {
  let interval: ReturnType<typeof setInterval>;

  if (timer > 0) {
    interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
  }

  return () => clearInterval(interval);
}, [timer]);

  // Envoi OTP
  const sendOtp = async () => {
    try {
      await axios.post('http://<TON_IP>:5000/api/verify/send-otp', { phone });
      Alert.alert('Code envoyé par SMS');
      setStep('verify');
      setTimer(60); // démarre le timer
    } catch {
      Alert.alert('Erreur', 'Échec envoi OTP');
    }
  };

  // Vérifier code
  const verifyOtp = async () => {
    try {
      const res = await axios.post('http://<TON_IP>:5000/api/verify/check-otp', { phone, code });
      if (res.data.verified) {
        Alert.alert('Succès', 'Code vérifié ✅');
        // rediriger ou autoriser une action ici
      } else {
        Alert.alert('Code invalide');
      }
    } catch {
      Alert.alert('Erreur serveur');
    }
  };

  return (
    <View style={styles.container}>
      {step === 'send' ? (
        <>
          <TextInput
            placeholder="Numéro de téléphone"
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
          <Button title="Envoyer OTP" onPress={sendOtp} />
        </>
      ) : (
        <>
          <Text>Code envoyé à {phone}</Text>
          <TextInput
            placeholder="Code reçu"
            style={styles.input}
            value={code}
            onChangeText={setCode}
            keyboardType="number-pad"
          />
          <Button title="Vérifier" onPress={verifyOtp} />

          {/* Réenvoi désactivé pendant 60s */}
          <TouchableOpacity
            style={[
              styles.resendButton,
              timer > 0 ? styles.disabled : styles.enabled,
            ]}
            disabled={timer > 0}
            onPress={sendOtp}
          >
            <Text style={{ color: timer > 0 ? '#999' : '#126b4a' }}>
              {timer > 0
                ? `Réessayer dans ${timer}s`
                : '🔁 Renvoyer le code'}
            </Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  input: {
    borderWidth: 1, borderColor: '#ccc', borderRadius: 8,
    padding: 10, marginBottom: 10,
  },
  resendButton: {
    marginTop: 12,
    alignItems: 'center',
    paddingVertical: 10,
  },
  enabled: {},
  disabled: { opacity: 0.6 },
});
