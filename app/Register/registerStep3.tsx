import React from 'react';
import {
  ScrollView,
  Text,
  TextInput,
  View,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useRegisterViewModel } from '../../viewmodels/registerViewModel';
import { useLanguage } from '../../context/LanguageContext';
import { useRouter } from 'expo-router';

export default function RegisterStep3() {
  const { t } = useLanguage();
  const router = useRouter();
  const { formData, updateField } = useRegisterViewModel();

  const renderInput = (label: string, field: keyof typeof formData, required = false, keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad') => (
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
        placeholderTextColor="#999"
        keyboardType={keyboardType}
      />
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Coordonnées & Statut</Text>
      <Text style={styles.subtitle}>Étape 3 sur 3</Text>
      <View style={styles.progressBar}>
        <View style={styles.progress} />
      </View>

      {renderInput('Téléphone', 'phone', true, 'phone-pad')}
      {renderInput('Email', 'email', true, 'email-address')}
      {renderInput('Région', 'region', true)}
      {renderInput('Ville', 'city')}
      {renderInput('Code postal', 'postalCode', false, 'numeric')}
      {renderInput('Pays', 'country')}
      {renderInput('Situation familiale', 'maritalStatus', true)}
      {renderInput('Profession', 'occupation', true)}
      {renderInput('Revenu mensuel', 'monthlyIncome', false, 'numeric')}

      {/* Navigation */}
      <View style={styles.navButtons}>
        <TouchableOpacity
          onPress={() => router.push('/Register/registerStep2')}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>⬅️ Précédent</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push('/Register/registerStep4')}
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
    width: '100%',
    backgroundColor: '#126b4a',
  },
  inputGroup: {
    marginBottom: 14,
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
