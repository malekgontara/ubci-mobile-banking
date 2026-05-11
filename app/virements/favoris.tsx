import React from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, ActivityIndicator, Alert
} from 'react-native';
import { useRouter } from 'expo-router';
import { useFavoritesViewModel } from '../../viewmodels/useFavoritesViewModel';

export default function VirementsFavoris() {
  const { favorites, loading, removeFavorite } = useFavoritesViewModel();
  const router = useRouter();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#126b4a" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Virements Favoris</Text>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item._id}
        ListEmptyComponent={<Text style={styles.empty}>Pas de favoris.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.beneficiaryName}</Text>
            <Text style={styles.amount}>{item.amount} TND</Text>
            <Text style={styles.motif}>{item.motif}</Text>

            <View style={styles.row}>
              <TouchableOpacity
                onPress={() => router.push({
                  pathname: '/virements/unitaire',
                  params: {
                    beneficiaryId: item.beneficiaryId,
                    amount: item.amount.toString(),
                    motif: item.motif
                  }
                })}
              >
                <Text style={styles.btnGreen}>Virement simple</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => router.push({
                  pathname: '/virements/permanent',
                  params: {
                    beneficiaryId: item.beneficiaryId,
                    amount: item.amount.toString(),
                    motif: item.motif
                  }
                })}
              >
                <Text style={styles.btnBlue}>Virement permanent</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => removeFavorite(item._id).catch(() =>
                  Alert.alert('Erreur', 'Suppression impossible')
                )}
              >
                <Text style={styles.btnRed}>Supprimer</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  empty: { textAlign: 'center', fontStyle: 'italic', color: '#555' },
  card: {
    padding: 16, borderRadius: 8, backgroundColor: '#f9f9f9',
    marginBottom: 12, borderWidth: 1, borderColor: '#ddd'
  },
  name: { fontSize: 16, fontWeight: '600' },
  amount: { fontSize: 16, color: '#126b4a' },
  motif: { fontSize: 14, color: '#555', marginBottom: 8 },
  row: {
    flexDirection: 'row', justifyContent: 'space-between',
    flexWrap: 'wrap', gap: 12
  },
  btnGreen: { color: '#126b4a', fontWeight: 'bold' },
  btnBlue:  { color: '#0077cc', fontWeight: 'bold' },
  btnRed:   { color: 'red',      fontWeight: 'bold' },
});
