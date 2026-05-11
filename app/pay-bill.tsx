// app/pay-bills.tsx

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';

export default function PayBillsScreen() {
  const [provider, setProvider] = useState<'STEG' | 'SONEDE'>('STEG');
  const [reference, setReference] = useState('');
  const [amount, setAmount] = useState('');
  const [account, setAccount] = useState('');

  return (
    <View style={styles.container}>
      <Image source={require('../assets/images/logoubci.png')} style={styles.logo} />
      <Text style={styles.title}>Payer une Facture</Text>

      <Text style={styles.label}>Fournisseur</Text>
      <View style={styles.providerContainer}>
        <TouchableOpacity
          style={[styles.providerButton, provider === 'STEG' && styles.selectedProvider]}
          onPress={() => setProvider('STEG')}
        >
          <Text style={styles.providerText}>STEG</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.providerButton, provider === 'SONEDE' && styles.selectedProvider]}
          onPress={() => setProvider('SONEDE')}
        >
          <Text style={styles.providerText}>SONEDE</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Référence du contrat"
        value={reference}
        onChangeText={setReference}
      />
      <TextInput
        style={styles.input}
        placeholder="Montant à payer (TND)"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />
      <TextInput
        style={styles.input}
        placeholder="Numéro de compte"
        value={account}
        onChangeText={setAccount}
      />

      <TouchableOpacity style={styles.confirmButton}>
        <Text style={styles.confirmText}>Confirmer le Paiement</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eafaf3',
    padding: 20,
    justifyContent: 'center',
  },
  logo: {
    width: 70,
    height: 70,
    alignSelf: 'center',
    marginBottom: 20,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#126b4a',
    textAlign: 'center',
    marginBottom: 30,
  },
  label: {
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  providerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  providerButton: {
    paddingVertical: 10,
    paddingHorizontal: 30,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  selectedProvider: {
    backgroundColor: '#d4f4e4',
    borderColor: '#126b4a',
  },
  providerText: {
    color: '#126b4a',
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 16,
    borderColor: '#eee',
    borderWidth: 1,
    fontSize: 16,
  },
  confirmButton: {
    backgroundColor: '#126b4a',
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 10,
  },
  confirmText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
