// components/AccountCard.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface AccountCardProps {
  type: string;
  balance: string;
  rib: string;
  cardImage: any;
  onChequePress?: () => void;
  onBnplPress?: () => void;
}

const AccountCard: React.FC<AccountCardProps> = ({
  type,
  balance,
  rib,
  cardImage,
  onChequePress,
  onBnplPress,
}) => {
  const [showBalance, setShowBalance] = useState(true);
  const cardHolder = 'MOHAMED ALI';
  const expiration = '12/27';

  return (
    <View style={styles.cardContainer}>
      <Image source={cardImage} style={styles.cardImageFull} />

      <View style={styles.cardOverlay}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardType}>{type}</Text>
          <TouchableOpacity onPress={() => setShowBalance(!showBalance)}>
            <Ionicons
              name={showBalance ? 'eye' : 'eye-off'}
              size={20}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.cardBalance}>
          {showBalance ? balance : '•••••'}
        </Text>

        <Text style={styles.cardRib}>{rib}</Text>

        <View style={styles.cardFooter}>
          <Text style={styles.cardHolder}>{cardHolder}</Text>
          <Text style={styles.expiration}>{expiration}</Text>
        </View>
      </View>

    
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 0,
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  cardImageFull: {
    width: '100%',
    height: 180,
    position: 'absolute',
    top: 0,
    left: 0,
    resizeMode: 'cover',
  },
  cardOverlay: {
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  cardBalance: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  cardRib: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 10,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardHolder: {
    fontSize: 14,
    color: '#fff',
  },
  expiration: {
    fontSize: 14,
    color: '#fff',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: '#f5f5f5',
  },
  outlinedButton: {
    borderWidth: 1,
    borderColor: '#126b4a',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#fff',
    flex: 1,
    marginRight: 8,
    alignItems: 'center',
  },
  outlinedButtonText: {
    color: '#126b4a',
    fontWeight: '600',
  },
  filledButton: {
    backgroundColor: '#126b4a',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 8,
    flex: 1,
    marginLeft: 8,
    alignItems: 'center',
  },
  filledButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default AccountCard;