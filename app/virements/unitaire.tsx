// app/virements/unitaire.tsx

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useUnitaireTransferViewModel } from '../../viewmodels/useUnitaireTransferViewModel';

export default function VirementUnitaire() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const {
    beneficiaries,
    selected,
    setSelected,
    amount,
    setAmount,
    motif,
    setMotif,
    dateOption,
    setDateOption,
    otpModal,
    setOtpModal,
    otp,
    setOtp,
    loading,
    sendOtp,
    verifyAndSubmit,
  } = useUnitaireTransferViewModel({
    beneficiaryId: params.beneficiaryId as string | undefined,
    amount: params.amount as string | undefined,
    motif: params.motif as string | undefined,
  });

  const phone = '+21612345678';

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Virement Unitaire</Text>

      <Text style={styles.label}>Choisir un bénéficiaire :</Text>
      {beneficiaries.map((b) => (
        <TouchableOpacity
          key={b._id}
          style={[
            styles.selector,
            selected?._id === b._id && styles.activeSelector,
          ]}
          onPress={() => setSelected(b)}
        >
          <Text style={styles.selectorText}>
            {b.name} — {b.accountNumber}
          </Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.label}>Montant (TND) :</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      <Text style={styles.label}>Motif :</Text>
      <TextInput
        style={styles.input}
        placeholder="Loyer, facture…"
        value={motif}
        onChangeText={setMotif}
      />

      <Text style={styles.label}>Date de virement :</Text>
      <View style={styles.optionRow}>
        <TouchableOpacity onPress={() => setDateOption('now')}>
          <Text style={dateOption === 'now' ? styles.selectedText : styles.optionText}>
            Maintenant
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setDateOption('later')}>
          <Text style={dateOption === 'later' ? styles.selectedText : styles.optionText}>
            Plus tard
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => sendOtp(phone).catch(() => Alert.alert('Erreur', 'OTP impossible'))}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.loginText}>Valider avec OTP</Text>
        )}
      </TouchableOpacity>

      {/* Modal OTP */}
      <Modal visible={otpModal} transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Confirmer par code OTP</Text>
            <TextInput
              style={styles.input}
              keyboardType="number-pad"
              maxLength={6}
              placeholder="Entrer le code"
              value={otp}
              onChangeText={setOtp}
            />
            <TouchableOpacity
              style={styles.loginButton}
              onPress={() =>
                verifyAndSubmit(phone, () => {
                  Alert.alert('Succès', 'Virement effectué');
                  router.replace('/(tabs)/home');
                }).catch((e: Error) =>
                  Alert.alert('Erreur', e.message || 'Échec opération')
                )
              }
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.loginText}>Confirmer</Text>
              )}
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setOtpModal(false)}>
              <Text style={styles.cancelText}>Annuler</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#eafaf3',
    alignItems: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#126b4a',
    marginVertical: 25,
  },
  label: {
    alignSelf: 'flex-start',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 12,
    color: '#333',
  },
  input: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#eee',
  },
  loginButton: {
    backgroundColor: '#126b4a',
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    width: '75%',
  },
  loginText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
  },
  selector: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginVertical: 4,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  activeSelector: {
    backgroundColor: '#d4f4e4',
    borderColor: '#126b4a',
    borderWidth: 1,
  },
  selectorText: {
    marginLeft: 8,
    color: '#126b4a',
    fontWeight: '600',
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 10,
  },
  optionText: { fontSize: 16, color: '#555' },
  selectedText: { fontSize: 16, fontWeight: 'bold', color: '#126b4a' },
  cancelText: {
    color: 'gray',
    marginTop: 10,
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: '85%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
    color: '#126b4a',
  },
});
