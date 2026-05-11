import React from 'react';
import {
  View,
  Text,
  Image,
  Alert,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useRegisterViewModel } from '../../viewmodels/registerViewModel';
import { useRouter } from 'expo-router';

export default function RegisterStep5({ onNext, onBack }: any) {
  const { formData, updateField } = useRegisterViewModel();
  const router = useRouter();

  const pickImage = async (side: 'idFrontPhoto' | 'idBackPhoto') => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled && result.assets.length > 0) {
      updateField(side, result.assets[0].uri);
    }
  };

  const handleNext = () => {
    if (!formData.idFrontPhoto || !formData.idBackPhoto) {
      Alert.alert('Erreur', 'Veuillez importer les deux photos de la CIN.');
      return;
    }
    onNext();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />
      <ScrollView style={styles.container} contentContainerStyle={styles.inner}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Documents d'identité</Text>
          <View style={styles.stepIndicator}>
            <Text style={styles.stepText}>Étape 5 sur 5</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '100%' }]} />
          </View>
        </View>

        {/* Instruction */}
        <View style={styles.instruction}>
          <Text style={styles.instructionText}>
            Veuillez importer des photos claires et lisibles du recto et verso de votre carte d’identité nationale.
          </Text>
        </View>

        {/* Front Photo */}
        <Text style={styles.label}>Photo recto de la CIN <Text style={styles.required}>*</Text></Text>
        {formData.idFrontPhoto && (
          <Image source={{ uri: formData.idFrontPhoto }} style={styles.imagePreview} />
        )}
        <TouchableOpacity style={styles.uploadButton} onPress={() => pickImage('idFrontPhoto')}>
          <Text style={styles.uploadButtonText}>📷 Importer photo recto</Text>
        </TouchableOpacity>

        {/* Back Photo */}
        <Text style={styles.label}>Photo verso de la CIN <Text style={styles.required}>*</Text></Text>
        {formData.idBackPhoto && (
          <Image source={{ uri: formData.idBackPhoto }} style={styles.imagePreview} />
        )}
        <TouchableOpacity style={styles.uploadButton} onPress={() => pickImage('idBackPhoto')}>
          <Text style={styles.uploadButtonText}>📷 Importer photo verso</Text>
        </TouchableOpacity>

        {/* Navigation */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.primaryButton} onPress={handleNext}>
            <Text style={styles.primaryButtonText}>Soumettre →</Text>
          </TouchableOpacity>

          <TouchableOpacity
                      style={styles.secondaryButton}
                      onPress={() => router.push('/Register/registerStep4')}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.secondaryButtonText}>← Précédent</Text>
                    </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  inner: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 6,
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  stepText: {
    fontSize: 14,
    color: '#64748b',
  },
 
  progressBar: {
    height: 4,
    backgroundColor: '#e2e8f0',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#059669',
  },
  instruction: {
    marginBottom: 24,
    backgroundColor: '#e0f2fe',
    padding: 12,
    borderRadius: 10,
  },
  instructionText: {
    fontSize: 14,
    color: '#1e3a8a',
    lineHeight: 20,
  },
  label: {
    fontWeight: '600',
    fontSize: 16,
    color: '#1f2937',
    marginTop: 16,
    marginBottom: 8,
  },
  required: {
    color: '#ef4444',
  },
  imagePreview: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    marginBottom: 12,
    resizeMode: 'cover',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  uploadButton: {
    backgroundColor: '#d1fae5',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  uploadButtonText: {
    color: '#065f46',
    fontWeight: '600',
  },
  buttonContainer: {
    marginTop: 20,
  },
  primaryButton: {
    backgroundColor: '#059669',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: '#f1f5f9',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  secondaryButtonText: {
    color: '#1f2937',
    fontSize: 16,
    fontWeight: '600',
  },
});
