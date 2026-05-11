import { Ionicons } from '@expo/vector-icons';
 import AsyncStorage from '@react-native-async-storage/async-storage';
 import axios from 'axios';
 import { useRouter } from 'expo-router';
 import React, { useState } from 'react';
 import {
   ActivityIndicator,
   Alert,
   Image,
   KeyboardAvoidingView,
   Platform,
   SafeAreaView,
   StyleSheet,
   Text,
   TextInput,
   TouchableOpacity,
   useColorScheme,
   View,
 } from 'react-native';
 import { useLanguage } from '../context/LanguageContext';

 const API_URL = 'http:192.168.1.13:5050';

 export default function LoginScreen() {
   const router = useRouter();
   const { language, setLanguage, t } = useLanguage();
   const isDark = useColorScheme() === 'dark';

   const [loginMethod, setLoginMethod] = useState<'id' | 'card' | null>(null);
   const [id, setId] = useState('');
   const [cardNumber, setCardNumber] = useState('');
   const [password, setPassword] = useState('');
   const [loading, setLoading] = useState(false);

   const handleLogin = async () => {
     if (!loginMethod) {
       Alert.alert(t('error'), t('chooseLoginMethod'));
       return;
     }

     const identifier = loginMethod === 'id' ? id : cardNumber;

     if (!identifier || !password) {
       Alert.alert(t('error'), t('fillFields'));
       return;
     }

     setLoading(true);
     try {
       const res = await axios.post(`${API_URL}/api/auth/login`, {
         identifier,
         password,
       });

       if (res.data.token) {
         await AsyncStorage.setItem('token', res.data.token);
         router.replace('/(tabs)/home');
       } else {
         Alert.alert(t('error'), t('loginFailed'));
       }
     } catch (error: any) {
       if (error.response?.status === 401) {
         Alert.alert(t('error'), t('invalidCredentials'));
       } else {
         Alert.alert(t('error'), t('networkError'));
       }
     } finally {
       setLoading(false);
     }
   };

   return (
     <SafeAreaView style={styles.container}>
       <KeyboardAvoidingView
         behavior={Platform.OS === 'ios' ? 'padding' : undefined}
         style={styles.inner}
       >
         <View style={styles.header}>
           <Image
             source={require('../assets/images/logoubci.png')}
             style={styles.logo}
           />
           <Text style={styles.title}>{t('UBCI')}</Text>

           <TouchableOpacity
             onPress={() => setLanguage(language === 'en' ? 'fr' : 'en')}
             style={styles.langButton}
           >
             <Text style={styles.langText}>{language === 'en' ? 'FR' : 'EN'}</Text>
           </TouchableOpacity>
         </View>

        

         <View style={styles.selectorContainer}>
           <TouchableOpacity
             style={[styles.selector, loginMethod === 'id' && styles.activeSelector]}
             onPress={() => setLoginMethod('id')}
           >
             <Ionicons name="person-outline" size={20} color="#126b4a" />
             <Text style={styles.selectorText}>{t('loginWithId')}</Text>
           </TouchableOpacity>

           <TouchableOpacity
             style={[styles.selector, loginMethod === 'card' && styles.activeSelector]}
             onPress={() => setLoginMethod('card')}
           >
             <Ionicons name="card-outline" size={20} color="#126b4a" />
             <Text style={styles.selectorText}>{t('loginWithCard')}</Text>
           </TouchableOpacity>
         </View>

         {loginMethod && (
           <>
             <TextInput
               placeholder={
                 loginMethod === 'id' ? t('enterId') : t('enterCard')
               }
               value={loginMethod === 'id' ? id : cardNumber}
               onChangeText={loginMethod === 'id' ? setId : setCardNumber}
               keyboardType={loginMethod === 'card' ? 'numeric' : 'default'}
               style={styles.input}
               placeholderTextColor="#999"
             />
             <TextInput
               placeholder={t('password')}
               value={password}
               onChangeText={setPassword}
               secureTextEntry
               style={styles.input}
               placeholderTextColor="#999"
             />
           </>
         )}
                <TouchableOpacity
           onPress={() => router.push('/forgot-password')}
           style={styles.linkContainer}
         >
           <Text style={styles.linkText}>{t('forgotPassword')}</Text>
         </TouchableOpacity>
         <TouchableOpacity
           onPress={handleLogin}
           style={styles.loginButton}
           disabled={loading}
         >
           {loading ? (
             <ActivityIndicator color="#fff" />
           ) : (
             <>
               <Ionicons name="lock-closed-outline" size={18} color="white" />
               <Text style={styles.loginText}>{t('login')}</Text>
             </>
           )}
         </TouchableOpacity>
         <TouchableOpacity
   style={styles.createAccount}
   onPress={() => router.push('/Register/registerStep1')}
   >
   <Ionicons name="person-add-outline" size={18} color="#126b4a" />
   <Text style={styles.createText}>{t('createAccount')}</Text>
 </TouchableOpacity>

      
       </KeyboardAvoidingView>
     </SafeAreaView>
    
   );
 }

 const styles = StyleSheet.create({
   container: {
     flex: 1,
     backgroundColor: '#eafaf3',
     justifyContent: 'center',
   },
   inner: {
     padding: 20,
     alignItems: 'center',
   },
   header: {
     alignItems: 'center',
     marginBottom: 3,
   },
   logo: {
     width: 90,
     height: 90,
     borderRadius: 40,
     backgroundColor: '#fff',
     resizeMode: 'contain',
     marginTop:-80,
   },
   title: {
     fontSize: 30,
     fontWeight: 'bold',
     color: '#126b4a',
     marginTop: 25,
   },
   subtitle: {
     color: '#555',
     fontSize: 14,
     marginTop: 4,
   },
   langButton: {
     position: 'absolute',
     top: -170,
     right: -140,
     backgroundColor: '#126b4a',
     paddingHorizontal: 10,
     paddingVertical: 4,
     borderRadius: 18,
   },
   langText: {
     color: '#fff',
     fontWeight: 'bold',
   },
   selectorContainer: {
     flexDirection: 'row',
     backgroundColor: '#f8f8f8',
     borderRadius: 12,
     padding: 6,
     marginVertical: 20,
   },
   selector: {
     flex: 1,
     backgroundColor: '#fff',
     borderRadius: 12,
     paddingVertical: 12,
     alignItems: 'center',
     marginHorizontal: 4,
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
   linkContainer: {
     marginTop: 16,
   },
   linkText: {
     color: '#126b4a',
     fontWeight: '500',
     textDecorationLine: 'underline',
   },
   createAccount: {
     marginTop: 16,
     paddingVertical: 14,
     paddingHorizontal: 24,
     borderRadius: 30,
     borderColor: '#126b4a',
     borderWidth: 1,
     flexDirection: 'row',
     justifyContent: 'center',
     alignItems: 'center',
     width: '75%',
   },
   createText: {
     color: '#126b4a',
     fontWeight: '600',
     marginLeft: 8,
   },
 });
/*
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import { useLanguage } from '../context/LanguageContext';

const API_URL = 'http:192.168.1.13:5050';

export default function LoginScreen() {
  const router = useRouter();
  const { language, setLanguage, t } = useLanguage();
  const isDark = useColorScheme() === 'dark';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert(t('error'), t('fillFields'));
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/api/auth/login`, {
        email,
        password,
      });

      if (res.data.token) {
        await AsyncStorage.setItem('token', res.data.token);
        router.replace('/(tabs)/home');
      } else {
        Alert.alert(t('error'), t('loginFailed'));
      }
    } catch (error: any) {
      if (error.response?.status === 401) {
        Alert.alert(t('error'), t('invalidCredentials'));
      } else {
        Alert.alert(t('error'), t('networkError'));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.inner}
      >
        <View style={styles.header}>
          <Image
            source={require('../assets/images/logoubci.png')}
            style={styles.logo}
          />
          <Text style={styles.title}>{t('UBCI')}</Text>
          <TouchableOpacity
            onPress={() => setLanguage(language === 'en' ? 'fr' : 'en')}
            style={styles.langButton}
          >
            <Text style={styles.langText}>{language === 'en' ? 'FR' : 'EN'}</Text>
          </TouchableOpacity>
        </View>

        <TextInput
          placeholder={t('email')}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
          placeholderTextColor="#999"
        />
        <TextInput
          placeholder={t('password')}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
          placeholderTextColor="#999"
        />

        <TouchableOpacity
          onPress={() => router.push('/forgot-password')}
          style={styles.linkContainer}
        >
          <Text style={styles.linkText}>{t('forgotPassword')}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleLogin}
          style={styles.loginButton}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Ionicons name="lock-closed-outline" size={18} color="white" />
              <Text style={styles.loginText}>{t('login')}</Text>
            </>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.createAccount}
          onPress={() => router.push('/Register/registerStep1')}
        >
          <Ionicons name="person-add-outline" size={18} color="#126b4a" />
          <Text style={styles.createText}>{t('createAccount')}</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eafaf3',
    justifyContent: 'center',
  },
  inner: {
    padding: 20,
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 3,
  },
  logo: {
    width: 90,
    height: 90,
    borderRadius: 40,
    backgroundColor: '#fff',
    resizeMode: 'contain',
    marginTop: -80,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#126b4a',
    marginTop: 25,
  },
  langButton: {
    position: 'absolute',
    top: -170,
    right: -140,
    backgroundColor: '#126b4a',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 18,
  },
  langText: {
    color: '#fff',
    fontWeight: 'bold',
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
  linkContainer: {
    marginTop: 16,
  },
  linkText: {
    color: '#126b4a',
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  createAccount: {
    marginTop: 16,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 30,
    borderColor: '#126b4a',
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '75%',
  },
  createText: {
    color: '#126b4a',
    fontWeight: '600',
    marginLeft: 8,
  },
});
*/