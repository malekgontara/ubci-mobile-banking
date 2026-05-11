import { useState, useEffect } from 'react';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Beneficiary = {
  _id: string;
  name: string;
  accountNumber: string;
};

export function useUnitaireTransferViewModel(initialParams: {
  beneficiaryId?: string;
  amount?: string;
  motif?: string;
}) {
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);
  const [selected, setSelected] = useState<Beneficiary | null>(null);
  const [amount, setAmount] = useState(initialParams.amount || '');
  const [motif, setMotif] = useState(initialParams.motif || '');
  const [dateOption, setDateOption] = useState<'now' | 'later'>('now');
  const [otpModal, setOtpModal] = useState(false);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  // Charger la liste des bénéficiaires (et sélectionner si param)
  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem('token');
      try {
        const res = await axios.get('http://<TON_IP>:5000/api/beneficiaries', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBeneficiaries(res.data);
        if (initialParams.beneficiaryId) {
          const b = res.data.find((x: any) => x._id === initialParams.beneficiaryId);
          if (b) setSelected(b);
        }
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  // Envoyer l’OTP
  const sendOtp = async (phone: string) => {
    try {
      await axios.post('http://<TON_IP>:5000/api/verify/send-otp', {
        phone, purpose: 'unit-transfer'
      });
      setOtpModal(true);
    } catch (err) {
      throw new Error('Envoi OTP échoué');
    }
  };

  // Vérifier l’OTP puis soumettre le virement
  const verifyAndSubmit = async (phone: string, onSuccess: () => void) => {
    setLoading(true);
    try {
      const v = await axios.post('http://<TON_IP>:5000/api/verify/check-otp', {
        phone, code: otp, purpose: 'unit-transfer'
      });
      if (!v.data.verified) throw new Error('OTP incorrect');

      const token = await AsyncStorage.getItem('token');
      await axios.post('http://<TON_IP>:5000/api/transfers', {
        beneficiaryId: selected!._id,
        amount: Number(amount),
        motif,
        date: dateOption === 'now' ? new Date() : undefined,
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      onSuccess();
    } finally {
      setLoading(false);
      setOtpModal(false);
    }
  };

  return {
    beneficiaries, selected, setSelected,
    amount, setAmount, motif, setMotif,
    dateOption, setDateOption,
    otpModal, setOtpModal, otp, setOtp,
    loading,
    sendOtp, verifyAndSubmit,
  };
}
