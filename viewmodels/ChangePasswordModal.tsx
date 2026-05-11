import React, { useState } from 'react';
import {
  Modal, View, Text, TextInput, Button, StyleSheet, Alert,
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ChangePasswordModal({ visible, onClose }: any) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const handleChangePassword = async () => {
    const token = await AsyncStorage.getItem('token');
    try {
      await axios.put('http://<TON_IP>:5000/api/change-password', {
        currentPassword,
        newPassword,
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      Alert.alert('Succès', 'Mot de passe mis à jour');
      onClose();
    } catch (err) {
      Alert.alert('Erreur', 'Mot de passe actuel incorrect');
    }
  };

  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.container}>
        <Text style={styles.title}>Changer le mot de passe</Text>
        <TextInput
          placeholder="Mot de passe actuel"
          secureTextEntry
          style={styles.input}
          value={currentPassword}
          onChangeText={setCurrentPassword}
        />
        <TextInput
          placeholder="Nouveau mot de passe"
          secureTextEntry
          style={styles.input}
          value={newPassword}
          onChangeText={setNewPassword}
        />
        <Button title="Valider" onPress={handleChangePassword} />
        <Button title="Annuler" onPress={onClose} color="#aaa" />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 20, marginBottom: 20, fontWeight: 'bold' },
  input: {
    borderWidth: 1, borderColor: '#ccc', borderRadius: 8,
    padding: 10, marginBottom: 10,
  },
});
