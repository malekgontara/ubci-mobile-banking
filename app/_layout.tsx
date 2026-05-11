import { Slot } from 'expo-router';
import { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LanguageProvider } from '../context/LanguageContext';

export default function RootLayout() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // ⏳ Simule un chargement (optionnel)
    const prepare = async () => {
      // Tu peux ajouter ici des vérifications de token, préférences, etc.
      await new Promise((resolve) => setTimeout(resolve, 500));
      setIsReady(true);
    };
    prepare();
  }, []);

  if (!isReady) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#126b4a" />
      </View>
    );
  }

  return (
    <LanguageProvider>
      <Slot />
    </LanguageProvider>
  );
}
