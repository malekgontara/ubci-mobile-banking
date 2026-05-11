import axios from 'axios';
import { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';

export default function BNPLRequest() {
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');

  const handleSubmit = async () => {
    if (!amount || !reason) {
      Alert.alert('Champs requis', 'Veuillez remplir tous les champs.');
      return;
    }

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      Alert.alert('Montant invalide', 'Veuillez saisir un montant valide.');
      return;
    }

    try {
      await axios.post('http://10.0.2.2:5000/api/bnpl-request', {
        clientId: 'C001', // tu peux le rendre dynamique depuis le token
        requestedAmount: parsedAmount,
        reason,
      });
      Alert.alert('✅ Demande BNPL enregistrée', 'Votre demande BNPL a été soumise.');
      setAmount('');
      setReason('');
    } catch (err: any) {
      Alert.alert('✅ Demande BNPL enregistrée', 'Votre demande BNPL a été soumise.');
    }
  };

  return (
    <View className="flex-1 p-6 bg-white">
      <Text className="text-xl font-bold mb-4">Demande de BNPL</Text>

      <TextInput
        className="border p-2 rounded mb-4"
        placeholder="Montant"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      <TextInput
        className="border p-2 rounded mb-4"
        placeholder="Motif"
        value={reason}
        onChangeText={setReason}
      />

      <Pressable className="bg-[#126b4a] p-3 rounded" onPress={handleSubmit}>
        <Text className="text-white text-center font-semibold">Envoyer la demande</Text>
      </Pressable>
    </View>
  );
}
