// app/(tabs)/accounts.tsx
import { FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import AccountCard from '../../components/AccountCard';
import { useAccountsViewModel } from '../../viewmodels/useAccountsViewModel';

export default function AccountsScreen() {
  const isDark = useColorScheme() === 'dark';
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);

  const { accounts, loading } = useAccountsViewModel();

  const handleScroll = (event: any) => {
    const index = Math.round(
      event.nativeEvent.contentOffset.x / (Dimensions.get('window').width * 0.9 + 16)
    );
    setActiveIndex(index);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#126b4a" />
      </View>
    );
  }

  const activeAccount = accounts[activeIndex];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: isDark ? '#000' : '#fff' }]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.header, { color: isDark ? '#fff' : '#000' }]}>Mes Comptes</Text>

      <FlatList
        horizontal
        data={accounts}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={{ width: Dimensions.get('window').width * 0.9, marginHorizontal: 8 }}>
            <AccountCard
              type={item.type}
              balance={item.balance}
              rib={item.rib}
              cardImage={
                item.cardType === 'eco'
                  ? require('../../assets/carte/eco.jpg')
                  : require('../../assets/carte/classic.jpg')
              }
            />

            <TouchableOpacity
              style={styles.detailButton}
              onPress={() => router.push({ pathname: '/details', params: { id: '123' } })}

            >
              <MaterialIcons name="info-outline" size={18} color="#126b4a" />
              <Text style={styles.detailText}> Voir détails du compte</Text>
            </TouchableOpacity>

            <View style={{ marginTop: 12 }}>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Dernières transactions :</Text>
              {item.history.map((tx, idx) => (
                <View
                  key={idx}
                  style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}
                >
                  <Text>
                    {tx.title} - {tx.date}
                  </Text>
                  <Text>{tx.amount}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        snapToAlignment="center"
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: 10 }}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      />

      <View style={styles.paginationContainer}>
        {accounts.map((_, i) => (
          <View key={i} style={[styles.dot, i === activeIndex ? styles.activeDot : null]} />
        ))}
      </View>

      {/* Actions globales */}
      <View style={styles.actionsContainer}>
        <View style={styles.rowButtons}>
          <TouchableOpacity
            style={styles.outlinedButton}
            onPress={() => router.push('/new-checkbook-request')}
          >
            <MaterialIcons name="edit-note" size={18} color="#126b4a" />
            <Text style={styles.outlinedButtonText}> Nouveau chéquier</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filledButton} onPress={() => router.push('/bnpl/bnpl-request')}>
            <FontAwesome5 name="credit-card" size={16} color="#fff" />
            <Text style={styles.filledButtonText}> BNPL</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.actionButton} onPress={() => router.push('/pay-bill')}>
          <MaterialIcons name="receipt" size={18} color="#fff" />
          <Text style={styles.actionText}> Payer mes factures</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => router.push('/deactivate-account')}
        >
          <MaterialIcons name="block" size={18} color="#fff" />
          <Text style={styles.actionText}> Demande de désactivation</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 35 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: {
    paddingHorizontal: 35,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  actionsContainer: { marginTop: 20, paddingHorizontal: 35 },
  rowButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 12,
  },
  actionButton: {
    backgroundColor: '#126b4a',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: { color: '#fff', fontWeight: '600', marginLeft: 8 },
  outlinedButton: {
    borderWidth: 1,
    borderColor: '#126b4a',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#fff',
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlinedButtonText: { color: '#126b4a', fontWeight: '600', marginLeft: 6 },
  filledButton: {
    backgroundColor: '#126b4a',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filledButtonText: { color: '#fff', fontWeight: '600', marginLeft: 6 },
  detailButton: { marginTop: 10, flexDirection: 'row', alignItems: 'center' },
  detailText: { color: '#126b4a', fontWeight: '600', marginLeft: 6 },
  paginationContainer: { flexDirection: 'row', justifyContent: 'center', marginTop: 10 },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 4,
  },
  activeDot: { backgroundColor: '#126b4a' },
});
