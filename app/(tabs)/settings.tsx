import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  useColorScheme,
  Image,
  Switch,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSettingsViewModel } from '../../viewmodels/useSettingsViewModel';
import ChangePasswordModal from '../../viewmodels/ChangePasswordModal';


export default function SettingsScreen() {
  const router = useRouter();
  const isDark = useColorScheme() === 'dark';
  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const {
  alertSolde,
  setAlertSolde,
  alertSecurity,
  setAlertSecurity,
  alertActivity,
  setAlertActivity,
} = useSettingsViewModel();
const [showModal, setShowModal] = useState(false);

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

  return (
    <ScrollView style={[styles.container, { backgroundColor: isDark ? '#111' : '#fff' }]}>
      {/* Profil */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text  style={styles.sectionTitle}  >Profil</Text>
        </View>
        <TouchableOpacity
  style={styles.settingRow}
  onPress={() => router.push({
      pathname: '/otp-verification',
      params: {
        phone: '+21612345678', //  à remplacer dynamiquement plus tard
        purpose: 'pin-change',
        next: '/change-password', //  ou une autre page
      },
    })
  }
>
  <Ionicons name="key-outline" size={18} color="#555" />
  <Text style={styles.settingText}>Changer le mot de passe / PIN</Text>
</TouchableOpacity>

      </View>

      {/* Sécurité */}
      <View style={styles.section}>
  <View style={styles.sectionHeader}>
    <Ionicons name="lock-closed-outline" size={20} color="#126b4a" />
    <Text style={styles.sectionTitle}>Sécurité</Text>
  </View>
  <TouchableOpacity style={styles.settingRow}>
    <Ionicons name="key-outline" size={18} color="#555" />
    <Text style={styles.settingText}>Changer le mot de passe / PIN</Text>
  </TouchableOpacity>
  <TouchableOpacity style={styles.settingRow}>
    <Ionicons name="finger-print-outline" size={18} color="#555" />
    <Text style={styles.settingText}>Activer Face ID</Text>
  </TouchableOpacity>
</View>

<View style={styles.section}>
  <View style={styles.sectionHeader}>
    <Ionicons name="globe-outline" size={20} color="#126b4a" />
    <Text style={styles.sectionTitle}>Langue</Text>
  </View>
  <Text style={styles.settingText}>Français / English</Text>
</View>

<View style={styles.section}>
  <View style={styles.sectionHeader}>
    <Ionicons name="notifications-outline" size={20} color="#126b4a" />
    <Text style={styles.sectionTitle}>Notifications</Text>
  </View>
  <View style={styles.toggleRow}>
    <Text style={styles.settingText}>Alerte solde</Text>
    <Switch value={alertSolde} onValueChange={setAlertSolde} />
  </View>
  <View style={styles.toggleRow}>
    <Text style={styles.settingText}>Alerte sécurité</Text>
    <Switch value={alertSecurity} onValueChange={setAlertSecurity} />
  </View>
  <View style={styles.toggleRow}>
    <Text style={styles.settingText}>Activité du compte</Text>
    <Switch value={alertActivity} onValueChange={setAlertActivity} />
  </View>
</View>

<View style={styles.section}>
 
  <Text style={styles.aiText}>Le système analyse votre profil pour :</Text>
  <Text style={styles.aiSubText}>• Éligibilité au carnet de chèques</Text>
  <Text style={styles.aiSubText}>• Accès au service BNPL (ancienneté, revenu, secteur…)</Text>
</View>


      {/* Déconnexion */}
      <TouchableOpacity style={styles.logoutButton}>
        <Ionicons name="log-out-outline" size={18} color="#fff" />
        <Text style={styles.logoutText}>Se déconnecter</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 35,
  },
  section: {
    marginBottom: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },

  sectionEmoji: {
    fontSize: 18,
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#126b4a',
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  profileName: {
    fontWeight: '600',
    fontSize: 16,
    color: '#000',
  },
  profileDetails: {
    fontSize: 13,
    color: '#777',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    gap: 10,
  },
  settingText: {
    fontSize: 14,
    color: '#333',
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  aiText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#444',
    marginBottom: 4,
  },
  aiSubText: {
    fontSize: 13,
    color: '#555',
    paddingLeft: 12,
  },
  logoutButton: {
    backgroundColor: '#126b4a',
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 30,
    marginTop: 10,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  logoutText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
});
