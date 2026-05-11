import React from 'react';
import { View, Text, TextInput, Pressable, Alert } from 'react-native';
import { useState } from 'react';
import axios from 'axios';

export default function RequestCheckbook() {
  const [account, setAccount] = useState('');
  const [reason, setReason] = useState('');

  const handleSubmit = async () => {
    try {
      await axios.post('http://192.168.1.13:3000/request-checkbook', { clientId: 'C001', account, reason });
      Alert.alert(' Demande envoyée', 'Votre demande de chéquier a été enregistrée.');
    } catch (err) {
      Alert.alert(' Erreur', 'Impossible d"envoyer la demande.');
    }
  };

  return (
    <View className="flex-1 p-6 bg-white">
      <Text className="text-xl font-bold mb-4">Demander un chéquier</Text>
      <TextInput className="border p-2 rounded mb-4" placeholder="Compte IBAN" value={account} onChangeText={setAccount} />
      <TextInput className="border p-2 rounded mb-4" placeholder="Motif" value={reason} onChangeText={setReason} />
      <Pressable className="bg-[#126b4a] p-3 rounded" onPress={handleSubmit}>
        <Text className="text-white text-center">Envoyer la demande</Text>
      </Pressable>
    </View>
  );
}
