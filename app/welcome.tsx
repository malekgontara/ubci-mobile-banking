// app/welcome.tsx
import React from 'react';
import { View, Text, Image, Pressable, StyleSheet, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={['#cdeee1', '#a6d7c6', '#6ec1a8']}
      style={styles.container}
    >
      <StatusBar style="light" />

      <View style={styles.header}>
        <Image
          source={require('../assets/images/logoubci.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>Welcome</Text>
        <Text style={styles.subtitle}>
          To register for UBCI Mobile Banking tap ‘Start’
        </Text>
      </View>

      <Pressable onPress={() => router.replace('/login')} style={styles.button}>
        <Text style={styles.buttonText}>Start</Text>
      </Pressable>

      <Text style={styles.footer}>
        Need help? Please call{' '}
        <Text style={styles.phone}>+216 70 000 050</Text>
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#126b4a',
  },
  subtitle: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginTop: 8,
  },
  button: {
    backgroundColor: '#126b4a',
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 30,
    shadowColor: '#126b4a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  footer: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  phone: {
    color: '#126b4a',
    fontWeight: 'bold',
  },
});
