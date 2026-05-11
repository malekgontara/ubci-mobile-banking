import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

type Message = {
  id: number;
  sender: 'user' | 'bot';
  text: string;
};

const FakeChatbot = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (input.trim() === '') return;

    const userMessage: Message = {
      id: Date.now(),
      sender: 'user',
      text: input.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    setTimeout(() => {
      const botResponse: Message = {
        id: Date.now() + 1,
        sender: 'bot',
        text: generateBotResponse(input),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 500);
  };

  const generateBotResponse = (userText: string): string => {
    const lower = userText.toLowerCase();

    if (lower.includes('solde')) {
      return 'Votre solde actuel est de 1 520 TND.';
    }

    if (lower.includes('bonjour')) {
      return 'Bonjour et bienvenue à UBCI SmartBank ! Comment puis-je vous aider ?';
    }

    if (lower.includes('merci')) {
      return 'Avec plaisir ! Si vous avez d’autres questions, n’hésitez pas 😊';
    }

    if (
      lower.includes('chèque') ||
      lower.includes('chequier') ||
      lower.includes('carnet') ||
      lower.includes('demande de chèque')
    ) {
      return 'Pour demander un carnet de chèques, allez dans la section “Comptes” puis appuyez sur “Demande de chèque”. Souhaitez-vous que je vous y redirige ?';
    }

    if (
      lower.includes('payer') && lower.includes('facture') ||
      lower.includes('pay bills') ||
      lower.includes('factures') ||
      lower.includes('steg') || lower.includes('sonede')
    ) {
      return 'Vous pouvez payer vos factures STEG ou SONEDE depuis “Pay My Bills”. Entrez votre numéro de contrat ou code client pour continuer.';
    }

    return 'Je n’ai pas bien compris votre demande. Pouvez-vous reformuler ou être plus précis ?';
  };

  const renderItem = ({ item }: { item: Message }) => (
    <View
      style={[
        styles.messageBubble,
        item.sender === 'user' ? styles.user : styles.bot,
      ]}
    >
      <Text style={styles.messageText}>{item.text}</Text>
    </View>
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.chatContainer}
      />
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Écrivez un message..."
          value={input}
          onChangeText={setInput}
          style={styles.input}
        />
        <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
          <Text style={styles.sendText}>Envoyer</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default FakeChatbot;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  chatContainer: { padding: 16, paddingBottom: 80 },
  messageBubble: {
    maxWidth: '80%',
    padding: 10,
    marginVertical: 6,
    borderRadius: 12,
  },
  user: {
    backgroundColor: '#126b4a',
    alignSelf: 'flex-end',
  },
  bot: {
    backgroundColor: '#e5e5ea',
    alignSelf: 'flex-start',
  },
  messageText: {
    color: '#fff',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 1,
    borderColor: '#ddd',
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#f9f9f9',
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 25,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  sendButton: {
    backgroundColor: '#126b4a',
    paddingHorizontal: 20,
    marginLeft: 8,
    justifyContent: 'center',
    borderRadius: 25,
  },
  sendText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
