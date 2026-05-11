import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialIcons } from '@expo/vector-icons';

type CheckbookRequest = {
  _id: string;
  iban: string;
  deliveryAddress: string;
  status: 'En attente' | 'Acceptée' | 'Rejetée';
  requestedAt: string;
};

export default function MesDemandesScreen() {
  const [requests, setRequests] = useState<CheckbookRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        const res = await axios.get('http://192.168.1.13:5000/api/checkbook-request/mine', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const sorted = res.data.sort(
          (a: CheckbookRequest, b: CheckbookRequest) =>
            new Date(b.requestedAt).getTime() - new Date(a.requestedAt).getTime()
        );
        setRequests(sorted);
      } catch (err) {
        console.error('Erreur récupération demandes', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  const statusColors = {
    'Acceptée': '#2e7d32',
    'Rejetée': '#c62828',
    'En attente': '#ff9800',
  };

  const renderItem = ({ item }: { item: CheckbookRequest }) => (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.label}>IBAN :</Text>
        <Text style={styles.value}>{item.iban}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Adresse :</Text>
        <Text style={styles.value}>{item.deliveryAddress}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Statut :</Text>
        <View style={styles.statusContainer}>
          <Text style={[styles.value, { color: statusColors[item.status] }]}>
            {item.status}
          </Text>
          {item.status === 'Rejetée' && (
            <MaterialIcons name="report-problem" size={18} color="#c62828" style={{ marginLeft: 8 }} />
          )}
        </View>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Date :</Text>
        <Text style={styles.value}>
          {new Date(item.requestedAt).toLocaleString('fr-FR')}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mes demandes de chéquier</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#126b4a" />
      ) : requests.length === 0 ? (
        <Text style={styles.emptyText}>Aucune demande encore effectuée.</Text>
      ) : (
        <FlatList
          data={requests}
          renderItem={renderItem}
          keyExtractor={(item) => item._id}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 40,
    backgroundColor: '#eafaf3',
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#126b4a',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  label: {
    fontWeight: '600',
    color: '#333',
  },
  value: {
    fontSize: 16,
    marginTop: 4,
  },
  row: {
    marginTop: 10,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emptyText: {
    fontStyle: 'italic',
    color: '#777',
    textAlign: 'center',
    marginTop: 40,
  },
});
