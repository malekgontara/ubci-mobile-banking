import React from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useLanguage } from '../../context/LanguageContext';
import { useRegisterViewModel } from '../../viewmodels/registerViewModel';
import RadioGroup from '../../components/ui/RadioGroup';

export default function RegisterStep4() {
  const router = useRouter();
  const { t } = useLanguage();
  const { formData, updateField } = useRegisterViewModel();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.inner}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Informations Complémentaires</Text>
          <View style={styles.stepIndicator}>
            <Text style={styles.stepText}>Étape 4 sur 5</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '80%' }]} />
          </View>
        </View>

        {/* Conformité légale */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Conformité légale</Text>
          <Text style={styles.sectionDescription}>
            Ces informations sont requises pour respecter les réglementations bancaires.
          </Text>

          {/* Politically Exposed */}
          <View style={styles.questionGroup}>
            <Text style={styles.questionLabel}>
              {t('register.exposed')} <Text style={styles.required}>*</Text>
            </Text>
            <Text style={styles.questionHelper}>
              Êtes-vous une personne politiquement exposée ?
            </Text>
            <View style={styles.radioContainer}>
              <RadioGroup
                value={formData.isPoliticallyExposed ?? ''}
                onChange={(val) => updateField('isPoliticallyExposed', val)}
                options={[t('yes'), t('no')]}
              />
            </View>
          </View>

          {/* Beneficiary */}
          <View style={styles.questionGroup}>
            <Text style={styles.questionLabel}>
              {t('register.beneficiary')} <Text style={styles.required}>*</Text>
            </Text>
            <Text style={styles.questionHelper}>
              Êtes-vous le véritable bénéficiaire de ce compte ?
            </Text>
            <View style={styles.radioContainer}>
              <RadioGroup
                value={formData.isRealBeneficiary ?? ''}
                onChange={(val) => updateField('isRealBeneficiary', val)}
                options={[t('yes'), t('no')]}
              />
            </View>
          </View>

          {/* Proxy */}
          <View style={styles.questionGroup}>
            <Text style={styles.questionLabel}>
              {t('register.proxy')} <Text style={styles.required}>*</Text>
            </Text>
            <Text style={styles.questionHelper}>
              Avez-vous donné procuration à quelqu'un ?
            </Text>
            <View style={styles.radioContainer}>
              <RadioGroup
                value={formData.hasProxy ?? ''}
                onChange={(val) => updateField('hasProxy', val)}
                options={[t('yes'), t('no')]}
              />
            </View>
          </View>
        </View>

        {/* Relations bancaires */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Relations bancaires</Text>

          <View style={styles.questionGroup}>
            <Text style={styles.questionLabel}>
              {t('register.bankRelations')} <Text style={styles.required}>*</Text>
            </Text>
            <Text style={styles.questionHelper}>
              Avez-vous des comptes dans d'autres banques ?
            </Text>
            <View style={styles.radioContainer}>
              <RadioGroup
                value={formData.hasOtherBanks ?? ''}
                onChange={(val) => updateField('hasOtherBanks', val)}
                options={[t('yes'), t('no')]}
              />
            </View>

            {/* Champ conditionnel */}
            {formData.hasOtherBanks === t('yes') && (
              <View style={styles.conditionalInput}>
                <Text style={styles.inputLabel}>Précisez les autres banques</Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="Nom des autres banques..."
                    placeholderTextColor="#94a3b8"
                    value={formData.otherBanks ?? ''}
                    onChangeText={(val) => updateField('otherBanks', val)}
                    multiline
                    numberOfLines={3}
                    textAlignVertical="top"
                  />
                </View>
              </View>
            )}
          </View>
        </View>

        {/* Notice */}
        <View style={styles.noticeContainer}>
          <View style={styles.noticeIcon}>
            <Text style={styles.noticeIconText}>ⓘ</Text>
          </View>
          <View style={styles.noticeContent}>
            <Text style={styles.noticeTitle}>Information importante</Text>
            <Text style={styles.noticeText}>
              Toutes les informations fournies doivent être exactes et véridiques.
              Elles seront vérifiées conformément aux réglementations en vigueur.
            </Text>
          </View>
        </View>

        {/* Navigation */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.push('/Register/registerStep5')}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>Continuer →</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => router.push('/Register/registerStep3')}
            activeOpacity={0.8}
          >
            <Text style={styles.secondaryButtonText}>← Précédent</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpacing} />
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
  },
  header: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 24,
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 8,
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  stepText: {
    fontSize: 16,
    color: '#64748b',
    fontWeight: '500',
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
    borderRadius: 2,
  },
  section: {
    backgroundColor: '#ffffff',
    marginHorizontal: 24,
    marginBottom: 24,
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#059669',
  },
  sectionDescription: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 24,
    lineHeight: 20,
  },
  questionGroup: {
    marginBottom: 32,
  },
  questionLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  questionHelper: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 16,
    lineHeight: 20,
  },
  required: {
    color: '#ef4444',
  },
  radioContainer: {
    marginBottom: 8,
  },
  conditionalInput: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  inputContainer: {
    position: 'relative',
  },
  input: {
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    backgroundColor: '#ffffff',
    color: '#1e293b',
    fontWeight: '500',
    minHeight: 80,
  },
  noticeContainer: {
    flexDirection: 'row',
    backgroundColor: '#fef3c7',
    marginHorizontal: 24,
    marginBottom: 24,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b',
  },
  noticeIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#f59e0b',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  noticeIconText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  noticeContent: {
    flex: 1,
  },
  noticeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#92400e',
    marginBottom: 4,
  },
  noticeText: {
    fontSize: 13,
    color: '#92400e',
    lineHeight: 18,
  },
  buttonContainer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  primaryButton: {
    backgroundColor: '#059669',
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#059669',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: '#f1f5f9',
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  secondaryButtonText: {
    color: '#475569',
    fontSize: 18,
    fontWeight: '600',
  },
  bottomSpacing: {
    height: 20,
  },
});