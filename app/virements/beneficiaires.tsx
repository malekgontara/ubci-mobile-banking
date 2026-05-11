import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, FlatList, TextInput,
  TouchableOpacity, Alert, Modal, ScrollView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';

type Beneficiary = {
  id: string;
  name: string;
  email: string;
  accountNumber: string;
  type: string;
};

export default function GererBeneficiaires() {
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newBeneficiary, setNewBeneficiary] = useState({
    name: '', email: '', accountNumber: '', type: 'Interne'
  });

  useEffect(() => {
    fetchBeneficiaries();
  }, []);

  const fetchBeneficiaries = async () => {
    try {
      const res = await axios.get('http://192.168.1.13:3001/api/beneficiaries');
      setBeneficiaries(res.data);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de charger les bénéficiaires');
    }
  };

  const addBeneficiary = async () => {
    try {
      const res = await axios.post('http://192.168.1.13:3001/api/beneficiaries', newBeneficiary);
      setBeneficiaries([...beneficiaries, res.data]);
      setShowModal(false);
      setNewBeneficiary({ name: '', email: '', accountNumber: '', type: 'Interne' });
    } catch (error) {
      Alert.alert('Erreur', 'Ajout impossible');
    }
  };

  const deleteBeneficiary = async (id: string) => {
    try {
      await axios.delete(`http://192.168.1.13:3001/api/beneficiaries/${id}`);
      setBeneficiaries(beneficiaries.filter(b => b.id !== id));
    } catch (error) {
      Alert.alert('Erreur', 'Suppression impossible');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gérer mes bénéficiaires</Text>

      <TextInput
        style={styles.input}
        placeholder="Rechercher un bénéficiaire..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={beneficiaries.filter(b => b.name.toLowerCase().includes(search.toLowerCase()))}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.selector}>
            <Text style={styles.selectorText}>{item.name} ({item.type})</Text>
            <TouchableOpacity onPress={() => deleteBeneficiary(item.id)}>
              <Ionicons name="trash-outline" size={20} color="red" />
            </TouchableOpacity>
          </View>
        )}
      />

      <TouchableOpacity style={styles.loginButton} onPress={() => setShowModal(true)}>
        <Ionicons name="person-add-outline" size={20} color="#fff" />
        <Text style={styles.loginText}>Ajouter un bénéficiaire</Text>
      </TouchableOpacity>

      <Modal visible={showModal} animationType="slide">
        <ScrollView contentContainerStyle={styles.modalContent}>
          <Text style={styles.modalTitle}>Ajouter un bénéficiaire</Text>

          <TextInput
            style={styles.input}
            placeholder="Nom"
            value={newBeneficiary.name}
            onChangeText={(val) => setNewBeneficiary({ ...newBeneficiary, name: val })}
          />
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={newBeneficiary.email}
            onChangeText={(val) => setNewBeneficiary({ ...newBeneficiary, email: val })}
          />
          <TextInput
            style={styles.input}
            placeholder="Numéro de compte"
            value={newBeneficiary.accountNumber}
            onChangeText={(val) => setNewBeneficiary({ ...newBeneficiary, accountNumber: val })}
          />
          <TextInput
            style={styles.input}
            placeholder="Type (Interne/Domestique)"
            value={newBeneficiary.type}
            onChangeText={(val) => setNewBeneficiary({ ...newBeneficiary, type: val })}
          />

          <TouchableOpacity style={styles.loginButton} onPress={addBeneficiary}>
            <Text style={styles.loginText}>Soumettre</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setShowModal(false)}>
            <Text style={styles.cancelText}>Annuler</Text>
          </TouchableOpacity>
        </ScrollView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#eafaf3',
    flex: 1,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#126b4a',
    marginVertical: 20,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#eee',
  },
  selector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 4,
    borderWidth: 1,
    borderColor: '#eee',
  },
  selectorText: {
    color: '#126b4a',
    fontWeight: '600',
    fontSize: 16,
  },
  loginButton: {
    backgroundColor: '#126b4a',
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    width: '100%',
  },
  loginText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
  },
  modalContent: {
    padding: 20,
    backgroundColor: '#eafaf3',
    flexGrow: 1,
    justifyContent: 'center',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#126b4a',
    marginBottom: 20,
    textAlign: 'center',
  },
  cancelText: {
    color: 'gray',
    marginTop: 16,
    textAlign: 'center',
  },
});
