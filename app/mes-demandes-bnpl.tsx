// app/demandes/MesDemandesBNPL.tsx
/*
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, useColorScheme } from 'react-native';
import axios from 'axios';
import { useAuth } from '../context/AuthContext'; // 🔁 Assure-toi d’avoir ce hook

type BNPLRequest = {
  _id: string;
  amount: number;
  duration: number;
  reason: string;
  status: 'En attente' | 'Acceptée' | 'Rejetée';
  createdAt: string;
};

export default function MesDemandesBNPL() {
  const [requests, setRequests] = useState<BNPLRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const isDark = useColorScheme() === 'dark';

  const { user, token } = useAuth(); // ✅ Récupère user + JWT token depuis le contexte

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await axios.get(`http://localhost:5050/api/bnpl/user/${user._id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setRequests(res.data);
      } catch (error) {
        console.error('Erreur lors du chargement des demandes BNPL:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user?._id) {
      fetchRequests();
    }
  }, [user?._id]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Acceptée':
        return 'green';
      case 'Rejetée':
        return 'red';
      default:
        return 'orange';
    }
  };

  if (loading) {
    return <ActivityIndicator size="large" color="#126b4a" />;
  }

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#000' : '#fff' }]}>
      <Text style={styles.title}>Mes Demandes BNPL</Text>
      <FlatList
        data={requests}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.text}>💰 Montant : {item.amount} TND</Text>
            <Text style={styles.text}>🕐 Durée : {item.duration} mois</Text>
            <Text style={styles.text}>📄 Raison : {item.reason}</Text>
            <Text style={[styles.status, { color: getStatusColor(item.status) }]}>
              Statut : {item.status}
            </Text>
            <Text style={styles.date}>📅 Envoyée le : {new Date(item.createdAt).toLocaleDateString()}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16, color: '#126b4a' },
  card: {
    backgroundColor: '#f3f3f3',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },
  text: { fontSize: 16, marginBottom: 4 },
  status: { fontSize: 16, fontWeight: 'bold', marginTop: 6 },
  date: { fontSize: 14, color: 'gray', marginTop: 4 },
});
*/