import React from 'react';
import {
  ScrollView,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useLanguage } from '../../context/LanguageContext';
import { useRegisterViewModel } from '../../viewmodels/registerViewModel';
import { useRouter } from 'expo-router';

export default function RegisterStep2() {
  const { t } = useLanguage();
  const router = useRouter();
  const { formData, updateField } = useRegisterViewModel();

  const renderInput = (label: string, field: keyof typeof formData, required = false) => (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>
        {label} {required && <Text style={styles.required}>*</Text>}
      </Text>
      <TextInput
        style={[
          styles.input,
          formData[field] ? styles.inputFilled : null,
        ]}
        value={formData[field] as string}
        onChangeText={(text) => updateField(field, text)}
        placeholder={label}
        placeholderTextColor="#aaa"
      />
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Pièce d'Identité</Text>
      <Text style={styles.subtitle}>Étape 2 sur 3</Text>
      <View style={styles.progressBar}>
        <View style={styles.progress} />
      </View>

      {/* Bloc info */}
      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>🪪 Informations de la pièce d'identité</Text>
        <Text style={styles.infoText}>
          Veuillez saisir les informations exactement comme elles apparaissent sur votre document officiel.
        </Text>
      </View>

      {/* Champs */}
      {renderInput("Pièce d'identité", 'pieceIdentite', true)}
      {renderInput("Numéro d'empreinte", 'numeroEmpreinte', true)}
      {renderInput("Date de délivrance", 'dateDelivrance', true)}
      {renderInput("Lieu de délivrance", 'lieuDelivrance', true)}

      {/* Navigation */}
      <View style={styles.navButtons}>
        <TouchableOpacity
          onPress={() => router.push('/Register/registerStep1')}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>⬅️ Précédent</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push('/Register/registerStep3')}
          style={styles.nextButton}
        >
          <Text style={styles.nextButtonText}>Suivant →</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f7fdf9',
    padding: 20,
    flex: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#122b1e',
  },
  subtitle: {
    color: '#666',
    fontSize: 14,
    marginBottom: 8,
  },
  progressBar: {
    height: 5,
    backgroundColor: '#eee',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 20,
  },
  progress: {
    height: 5,
    width: '66%',
    backgroundColor: '#126b4a',
  },
  infoBox: {
    backgroundColor: '#e7f0fc',
    borderLeftWidth: 3,
    borderLeftColor: '#4f7ccf',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  infoTitle: {
    fontWeight: 'bold',
    color: '#1f3a93',
    marginBottom: 4,
  },
  infoText: {
    color: '#333',
    fontSize: 14,
  },
  inputGroup: {
    marginBottom: 12,
  },
  label: {
    fontWeight: '600',
    marginBottom: 6,
    color: '#222',
  },
  required: {
    color: 'red',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
  },
  inputFilled: {
    backgroundColor: '#e7f8ef',
    borderColor: '#126b4a',
  },
  navButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
  },
  backButton: {
    backgroundColor: '#eee',
    padding: 16,
    borderRadius: 30,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
  },
  nextButton: {
    backgroundColor: '#126b4a',
    padding: 16,
    borderRadius: 30,
    flex: 1,
    marginLeft: 10,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#333',
    fontWeight: 'bold',
    fontSize: 16,
  },
  nextButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
