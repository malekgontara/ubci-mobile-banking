import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useLanguage } from '../../context/LanguageContext';
import { useRegisterViewModel } from '../../viewmodels/registerViewModel';

export default function ConfirmationScreen() {
  const { formData } = useRegisterViewModel();
  const { t } = useLanguage();
  const router = useRouter();

  const handleSubmit = () => {
    // TODO: Replace with actual API POST
    Alert.alert('Succès', 'Données envoyées avec succès !');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.inner}>
      <Text style={styles.title}>Confirmation des Informations</Text>
      <Text style={styles.subtitle}>Veuillez vérifier toutes les informations avant soumission</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Nom complet</Text>
        <Text style={styles.value}>{formData.firstName} {formData.lastName}</Text>

        <Text style={styles.label}>Date de naissance</Text>
        <Text style={styles.value}>{formData.birthDate}</Text>

        <Text style={styles.label}>Téléphone</Text>
        <Text style={styles.value}>{formData.phone}</Text>

        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{formData.email}</Text>

        <Text style={styles.label}>Région</Text>
        <Text style={styles.value}>{formData.region}</Text>

        <Text style={styles.label}>Revenu mensuel</Text>
        <Text style={styles.value}>{formData.monthlyIncome}</Text>

        <Text style={styles.label}>CIN - Recto</Text>
        {formData.idFrontPhoto && (
          <Image source={{ uri: formData.idFrontPhoto }} style={styles.imagePreview} />
        )}

        <Text style={styles.label}>CIN - Verso</Text>
        {formData.idBackPhoto && (
          <Image source={{ uri: formData.idBackPhoto }} style={styles.imagePreview} />
        )}
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity
          onPress={() => router.push('/Register/registerStep5')}
          style={styles.secondaryButton}
        >
          <Text style={styles.secondaryText}>← Modifier</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleSubmit}
          style={styles.primaryButton}
        >
          <Text style={styles.primaryText}>📨 Soumettre</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f8fafc',
    flex: 1,
  },
  inner: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 4,
  },
  subtitle: {
    color: '#64748b',
    fontSize: 14,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    marginBottom: 24,
    elevation: 2,
  },
  label: {
    fontWeight: '600',
    color: '#475569',
    marginTop: 12,
    marginBottom: 4,
  },
  value: {
    color: '#1e293b',
    fontSize: 16,
    fontWeight: '500',
  },
  imagePreview: {
    width: '100%',
    height: 160,
    borderRadius: 12,
    marginTop: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#059669',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryText: {
    color: '#475569',
    fontSize: 16,
    fontWeight: '600',
  },
});
