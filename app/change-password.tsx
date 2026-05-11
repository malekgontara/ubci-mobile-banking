// app/change-password.tsx
import React, { useState } from 'react';
import {View, Text, TextInput, Button, Alert, StyleSheet} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

export default function ChangePasswordScreen() {
  const [newPass, setNewPass] = useState('');

  const handleSubmit = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      await axios.post('http://<TON_IP>:5000/api/user/change-password', {
        password: newPass,
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });

      Alert.alert('Succès', 'Mot de passe modifié');
    } catch (err) {
      Alert.alert('Erreur', 'Échec de modification');
    }
  };

return (
  <View style={styles.container}>
    <Text style={styles.title}>Nouveau mot de passe</Text>
    <TextInput
      placeholder="********"
      secureTextEntry={true}
      value={newPass}
      onChangeText={setNewPass}
      style={styles.input}
    />
    <Button title="Valider" onPress={handleSubmit} />
  </View>
);


}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  input: {
    borderWidth: 1, borderColor: '#ccc', borderRadius: 8,
    padding: 10, marginBottom: 20,
  },
});
