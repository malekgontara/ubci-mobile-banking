import React from 'react';
import { View, Text, Button, Alert } from 'react-native';

export default function DeactivateAccount() {
  const handleDeactivate = () => {
    Alert.alert('Compte désactivé', 'Votre demande de désactivation a été envoyée.');
    // Tu peux aussi ajouter ici un appel API ou une navigation
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>Désactiver votre compte</Text>
      <Button title="Confirmer la désactivation" onPress={handleDeactivate} color="#126b4a" />
    </View>
  );
}
