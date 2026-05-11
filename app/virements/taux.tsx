import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  FlatList,
  RefreshControl,
} from 'react-native';
import { useExchangeRatesViewModel } from '../../viewmodels/useExchangeRatesViewModel';

export default function TauxDeChange() {
  const { rates, date, loading, error, refresh } = useExchangeRatesViewModel();

  // Convertir l'objet rates en tableau [ [currency, rate], ... ]
  const data = Object.entries(rates);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Taux de Change (Base : TND)</Text>

      {error && <Text style={styles.error}>{error}</Text>}

      {loading && !Object.keys(rates).length ? (
        <ActivityIndicator size="large" color="#126b4a" />
      ) : (
        <>
          <Text style={styles.date}>Mise à jour : {date}</Text>
          <FlatList
            data={data}
            keyExtractor={([currency]) => currency}
            refreshControl={
              <RefreshControl refreshing={loading} onRefresh={refresh} />
            }
            renderItem={({ item: [currency, value] }) => (
              <View style={styles.row}>
                <Text style={styles.currency}>{currency}</Text>
                <Text style={styles.value}>{value.toFixed(3)}</Text>
              </View>
            )}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: {
    marginTop: 20,
    paddingBottom: 8,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#126b4a',
  },
  date: {
    marginBottom: 12,
    fontSize: 12,
    color: '#555',
    textAlign: 'right',
  },
  error: {
    color: 'red',
    marginBottom: 12,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  currency: { fontSize: 18 },
  value: { fontSize: 18, color: '#126b4a', fontWeight: '600' },
});
