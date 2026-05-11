import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import Constants from 'expo-constants';

const API_URL = Constants.expoConfig?.extra?.API_URL;

interface Beneficiary {
  _id: string;
  name: string;
  accountNumber: string;
}

export default function PermanentTransferScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<Beneficiary | null>(null);
  const [amount, setAmount] = useState('');
  const [motif, setMotif] = useState('');

  useEffect(() => {
    const fetchBeneficiaries = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/beneficiaries`);
        setBeneficiaries(res.data);
      } catch (error) {
        console.error('Failed to fetch beneficiaries:', error);
      }
    };
    fetchBeneficiaries();
  }, []);

  const handleSubmit = async () => {
    if (!selectedBeneficiary || !amount || !motif) {
      Alert.alert('Error', 'Please fill all fields.');
      return;
    }

    try {
      await axios.post(`${API_URL}/api/transfers/permanent`, {
        beneficiaryId: selectedBeneficiary._id,
        amount,
        motif,
      });
      Alert.alert('Success', 'Permanent transfer submitted.');
      router.replace('/virements');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Transfer failed.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Permanent Transfer</Text>

      {beneficiaries.map((b) => (
        <TouchableOpacity
          key={b._id}
          style={[
            styles.beneficiary,
            selectedBeneficiary?._id === b._id && styles.selected,
          ]}
          onPress={() => setSelectedBeneficiary(b)}
        >
          <Text>{b.name} - {b.accountNumber}</Text>
        </TouchableOpacity>
      ))}

      <TextInput
        placeholder="Amount"
        keyboardType="numeric"
        style={styles.input}
        value={amount}
        onChangeText={setAmount}
      />

      <TextInput
        placeholder="Motif"
        style={styles.input}
        value={motif}
        onChangeText={setMotif}
      />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Ionicons name="send-outline" size={20} color="white" />
        <Text style={styles.buttonText}>Submit Transfer</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  beneficiary: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 10,
  },
  selected: {
    borderColor: '#126b4a',
    backgroundColor: '#e6f4ef',
  },
  input: {
    backgroundColor: '#f4f4f4',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#126b4a',
    padding: 14,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    marginLeft: 10,
  },
});
