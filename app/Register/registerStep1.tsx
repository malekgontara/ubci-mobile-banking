import React, { useState } from 'react';
import {
  ScrollView,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { useLanguage } from '../../context/LanguageContext';
import { useRegisterViewModel } from '../../viewmodels/registerViewModel';
import { useRouter } from 'expo-router';

export const options = {
  headerShown: false,
};

export default function RegisterStep1() {
  const { t } = useLanguage();
  const router = useRouter();
  const { formData, updateField } = useRegisterViewModel();

  const [showDateField, setShowDateField] = useState(false);

  const renderInput = (
    label: string,
    field: keyof typeof formData,
    required = false,
    keyboardType: 'default' | 'numeric' = 'default'
  ) => (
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
        keyboardType={keyboardType}
      />
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Informations Personnelles</Text>
      <Text style={styles.subtitle}>Étape 1 sur 3</Text>
      <View style={styles.progressBar}>
        <View style={styles.progress} />
      </View>

      <Text style={styles.sectionTitle}>Nom complet</Text>

      {/* Genre */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>
          Genre <Text style={styles.required}>*</Text>
        </Text>
        <View style={styles.genderContainer}>
          <TouchableOpacity
            style={[
              styles.genderButton,
              formData.gender === 'F' && styles.genderSelected,
            ]}
            onPress={() => updateField('gender', 'F')}
          >
            <Text style={styles.genderText}>F</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.genderButton,
              formData.gender === 'H' && styles.genderSelected,
            ]}
            onPress={() => updateField('gender', 'H')}
          >
            <Text style={styles.genderText}>H</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Date de naissance (champ texte) */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>
          Date de naissance <Text style={styles.required}>*</Text>
        </Text>
        <TextInput
          style={[
            styles.input,
            formData.birthDate ? styles.inputFilled : null,
          ]}
          value={formData.birthDate}
          onChangeText={(text) => updateField('birthDate', text)}
          placeholder="AAAA-MM-JJ"
          placeholderTextColor="#aaa"
        />
      </View>

      {renderInput('Prénom', 'firstName')}
      {renderInput('Nom du père', 'fatherName')}
      {renderInput('Nom du grand-père', 'grandFatherName')}
      {renderInput('Nom de famille', 'lastName', true)}
      {renderInput('Nom de la mère', 'motherName')}
      {renderInput('Nationalité', 'nationality')}
      {renderInput('Autre nationalité', 'otherNationality')}

      <TouchableOpacity
        onPress={() => router.push('/Register/registerStep2')}
        style={styles.nextButton}
      >
        <Text style={styles.nextButtonText}>Suivant →</Text>
      </TouchableOpacity>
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
    fontSize: 20,
    fontWeight: 'bold',
    color: '#122b1e',
  },
  subtitle: {
    color: '#666',
    fontSize: 12,
    marginBottom: 7,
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
    width: '33%',
    backgroundColor: '#126b4a',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#126b4a',
    marginTop: 15,
    marginBottom: 8,
    borderBottomWidth: 2,
    borderBottomColor: '#126b4a33',
    paddingBottom: 4,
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
  genderContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  genderButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
  },
  genderSelected: {
    backgroundColor: '#d4f4e4',
    borderColor: '#126b4a',
  },
  genderText: {
    color: '#126b4a',
    fontWeight: 'bold',
  },
  nextButton: {
    backgroundColor: '#126b4a',
    padding: 16,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 30,
  },
  nextButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
