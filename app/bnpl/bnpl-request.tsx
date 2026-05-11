import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import axios from 'axios';
import { useRouter } from 'expo-router';

export default function BNPLRequest() {
  const router = useRouter();
  const [iban, setIban] = useState('TN5903700100000000000123456');
  const [amount, setAmount] = useState('123');
  const [duration, setDuration] = useState('3');

  // Simulation values
  const interestRate = 0.15; // 15% par an
  const [monthly, setMonthly] = useState<number>(0);
  const [total, setTotal] = useState<number>(0);

  const handleCalculate = () => {
    const months = parseInt(duration);
    const principal = parseFloat(amount);
    if (!months || !principal || months <= 0) return;

    const monthlyInterest = interestRate / 12;
    const monthlyPayment = (principal * monthlyInterest) /
      (1 - Math.pow(1 + monthlyInterest, -months));
    setMonthly(parseFloat(monthlyPayment.toFixed(2)));
    setTotal(parseFloat((monthlyPayment * months).toFixed(2)));
  };

  const handleRequest = () => {
    if (!amount || parseFloat(amount) < 50 || parseFloat(amount) > 2000) {
      Alert.alert("Erreur", "Le montant doit être entre 50 et 2000 DT.");
      return;
    }

    router.push({
      pathname: '/bnpl/terms',
      params: { amount, duration },
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.logo}>🟩 UBCI</Text>
      <Text style={styles.title}>Demande BNPL</Text>
      <Text style={styles.subtitle}>
        Sélectionnez un compte et saisissez un montant.
      </Text>

      {/* Prêt actif */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Prêt Actif</Text>
        <Text style={styles.amount}>5000.00 DT</Text>
        <View style={styles.row}>
          <Text>Montant Restant:</Text>
          <Text>3750.00 DT</Text>
        </View>
        <View style={styles.row}>
          <Text>Paiement Mensuel:</Text>
          <Text>416.67 DT</Text>
        </View>
        <View style={styles.row}>
          <Text>Prochain Paiement:</Text>
          <Text>2025-04-15</Text>
        </View>
        <View style={styles.row}>
          <Text>Paiements Restants:</Text>
          <Text>9</Text>
        </View>
      </View>

      {/* Simulateur */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Simulateur de Prêt</Text>
        <TextInput
          style={styles.input}
          placeholder="Montant du Prêt (DT)"
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
        />
        <TextInput
          style={styles.input}
          placeholder="Durée (mois)"
          value={duration}
          onChangeText={setDuration}
          keyboardType="numeric"
        />
        <Pressable style={styles.button} onPress={handleCalculate}>
          <Text style={styles.buttonText}>Calculer</Text>
        </Pressable>

        <View style={styles.row}>
          <Text>Paiement Mensuel:</Text>
          <Text style={styles.green}>{monthly.toFixed(2)} DT</Text>
        </View>
        <View style={styles.row}>
          <Text>Paiement Total:</Text>
          <Text style={styles.green}>{total.toFixed(2)} DT</Text>
        </View>
        <View style={styles.row}>
          <Text>Taux d'Intérêt:</Text>
          <Text style={styles.green}>15% par an</Text>
        </View>
      </View>

      <Pressable style={styles.bigButton} onPress={handleRequest}>
        <Text style={styles.bigButtonText}>Demander un BNPL</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f0faf3',
    padding: 20,
    flexGrow: 1,
    alignItems: 'center',
    marginTop: 30,
  },
  logo: {
    fontSize: 24,
    color: '#126b4a',
    marginBottom: 10,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 22,
    color: '#126b4a',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 12,
    color: '#333',
  },
  amount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#126b4a',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#126b4a',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  green: {
    color: '#126b4a',
    fontWeight: 'bold',
  },
  bigButton: {
    backgroundColor: '#126b4a',
    padding: 16,
    borderRadius: 30,
    alignItems: 'center',
    width: '100%',
    marginTop: 12,
  },
  bigButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
