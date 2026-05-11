import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
  ActivityIndicator,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useHomeViewModel } from '../../viewmodels/useHomeViewModel';

export default function HomeScreen() {
  const isDark = useColorScheme() === 'dark';
  const router = useRouter();
  const [avatarUri, setAvatarUri] = useState<string | null>(null);

  const { clientName, balance, requests, loading } = useHomeViewModel();

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled && result.assets.length > 0) {
      setAvatarUri(result.assets[0].uri);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#126b4a" />
        <Text style={{ marginTop: 10, color: '#126b4a' }}>Chargement...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: isDark ? '#000' : '#fff' }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Bonjour + Avatar */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, { color: isDark ? '#fff' : '#333' }]}>Bonjour,</Text>
          <Text style={styles.username}>{clientName}</Text>
        </View>
        <TouchableOpacity onPress={pickImage}>
          <Image
            source={
              avatarUri
                ? { uri: avatarUri }
                : require('../../assets/images/default-avatar.png')
            }
            style={styles.avatar}
          />
        </TouchableOpacity>
      </View>

      {/* Solde global */}
      <View style={styles.balanceContainer}>
        <Text style={styles.balanceLabel}>Solde global</Text>
        <Text style={styles.balanceAmount}>{balance}</Text>
      </View>

      {/* Demandes */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mes Demandes</Text>
        {requests.length === 0 ? (
          <Text style={styles.requestItem}>Aucune demande trouvée.</Text>
        ) : (
          requests.map((req, idx) => (
            <Text key={idx} style={styles.requestItem}>
              {req.status === 'En attente' ? '🕒' : '✔️'} {req.type} demandé le {req.date}
            </Text>
          ))
        )}
      </View>

      {/* Boutons rapides */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.quickButton} onPress={() => router.push('/transfers')}>
          <Text style={styles.quickButtonText}>Virement</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickButton} onPress={() => router.push('/mes-demandes')}>
          <Text style={styles.quickButtonText}>Chéquier</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickButton} onPress={() => router.push('/mes-demandes')}>
          <Text style={styles.quickButtonText}>BNPL</Text>
        </TouchableOpacity>
      </View>
       
      {/* Chatbot */}
      <View style={{ marginTop: 40, marginBottom: 20, alignItems: 'center' }}>
        <TouchableOpacity onPress={() => router.push('/chatbot')}>
          <Text style={{ fontSize: 16, color: '#126b4a' }}>🤖 Besoin d’aide ? Discutons !</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 18,
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#126b4a',
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 24,
  },
  balanceContainer: {
    marginBottom: 24,
    backgroundColor: '#e3f6ef',
    padding: 16,
    borderRadius: 12,
  },
  balanceLabel: {
    fontSize: 16,
    color: '#666',
  },
  balanceAmount: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#126b4a',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#126b4a',
  },
  requestItem: {
    fontSize: 14,
    color: '#444',
    marginBottom: 4,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  quickButton: {
    flex: 1,
    backgroundColor: '#126b4a',
    marginHorizontal: 4,
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  quickButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
