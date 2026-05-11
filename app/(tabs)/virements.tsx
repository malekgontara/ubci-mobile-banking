import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function VirementsScreen() {
  const isDark = useColorScheme() === 'dark';
  const router = useRouter();

  const themeColors = {
    background: isDark ? '#121212' : '#fff',
    text: isDark ? '#fff' : '#126b4a',
    buttonBg: isDark ? '#1e1e1e' : '#f5f5f5',
    border: isDark ? '#444' : '#ddd',
    buttonText: isDark ? '#fff' : '#333',
    icon: isDark ? '#ccc' : '#126b4a',
  };

  const options = [
    { label: 'Virement Unitaire', icon: 'swap-horizontal', route: '/virements/unitaire' },
    { label: 'Virement Permanent', icon: 'infinite', route: '/virements/permanent' },
    { label: 'Gérer mes bénéficiaires', icon: 'person-add-outline', route: '/virements/beneficiaires' },
    { label: 'Virements Favoris', icon: 'heart-outline', route: '/virements/favoris' },
    { label: 'Taux de Change', icon: 'cash-outline', route: '/virements/taux' },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: themeColors.background }]}>
      <Text style={[styles.title, { color: themeColors.text }]}>Mes Virements</Text>

      {options.map((option, index) => (
        <Animated.View key={index} entering={FadeInDown.delay(index * 100)}>
          <TouchableOpacity
            style={[
              styles.button,
              {
                backgroundColor: themeColors.buttonBg,
                borderColor: themeColors.border,
              },
            ]}
             onPress={() => router.push(option.route as const)}
          >
            <Ionicons name={option.icon as any} size={22} color={themeColors.icon} style={styles.icon} />
            <Text style={[styles.buttonText, { color: themeColors.buttonText }]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        </Animated.View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20, 
    
  },
  title: {
    marginLeft: -16,
    marginTop:20 ,
    padding: 30,
    fontSize: 22,
    
    fontWeight: 'bold',
    
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
  },
  icon: {
    marginRight: 12,
  },
  buttonText: {
    fontSize: 16,
  },
});
