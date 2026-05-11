// app/forgot-password.tsximport React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ActivityIndicator,
  useColorScheme
} from 'react-native';
import { useRouter } from 'expo-router';
import axios from 'axios';
import Constants from 'expo-constants';
import { useLanguage } from '../context/LanguageContext';
import React,{useState} from 'react';

const API_URL =
  Constants.expoConfig?.extra?.apiUrl ||
  'http://192.168.1.20:5000'; // fallback si extra.apiUrl non défini

export default function ForgotPasswordScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const router = useRouter();
  const { t } = useLanguage();

  const [identifier, setIdentifier] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!identifier) {
      Alert.alert(t('error'), t('fillFields'));
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API_URL}/api/auth/forgot-password`, { identifier });
      Alert.alert(t('success'), t('resetLinkSent'), [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (err) {
      Alert.alert(t('error'), t('networkError'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#000' : '#fff' }]}>
      <Text style={[styles.title, { color: isDark ? '#fff' : '#000' }]}>
        {t('forgotPassword')}
      </Text>
      <TextInput
        placeholder={t('enterId')}
        placeholderTextColor={isDark ? '#ccc' : '#888'}
        value={identifier}
        onChangeText={setIdentifier}
        style={[
          styles.input,
          {
            backgroundColor: isDark ? '#1c1c1e' : '#f2f2f2',
            color: isDark ? '#fff' : '#000',
          },
        ]}
      />
      <TouchableOpacity
        style={styles.button}
        onPress={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>{t('sendResetLink')}</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    alignSelf: 'center',
  },
  input: {
    borderRadius: 10,
    padding: 14,
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#126b4a',
    padding: 14,
    borderRadius: 30,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
