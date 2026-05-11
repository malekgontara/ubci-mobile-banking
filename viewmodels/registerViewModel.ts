import { create } from 'zustand';
import axios from 'axios';

type RegisterData = {
  // Step 1 – Personal Info
  gender?: string;
  birthDate?: string;
  firstName?: string;
  fatherName?: string;
  grandFatherName?: string;
  lastName?: string;
  motherName?: string;
  nationality?: string;
  otherNationality?: string;

  // Step 2 – Identity Document
  pieceIdentite?: string;
  numeroEmpreinte?: string;
  dateDelivrance?: string;
  lieuDelivrance?: string;

  // Step 3 – Contact Info
  phone?: string;
  email?: string;
  city?: string;
  postalCode?: string;
  region?: string;
  country?: string;
  maritalStatus?: string;
  occupation?: string;
  monthlyIncome?: string;

  // Step 4 – Declarations
  isPoliticallyExposed?: string;
  isRealBeneficiary?: string;
  hasProxy?: string;
  hasOtherBanks?: string;
  otherBanks?: string;

  // Step 5 – Documents
  idFrontPhoto?: string; // URL or base64
  idBackPhoto?: string;
};

type RegisterViewModel = {
  formData: RegisterData;
  updateField: (field: keyof RegisterData, value: string) => void;
  resetForm: () => void;
  submitRegistration: () => Promise<void>;
};

export const useRegisterViewModel = create<RegisterViewModel>((set, get) => ({
  formData: {},

  updateField: (field, value) =>
    set((state) => ({
      formData: {
        ...state.formData,
        [field]: value,
      },
    })),

  resetForm: () =>
    set(() => ({
      formData: {},
    })),

  submitRegistration: async () => {
    try {
      const data = get().formData;
      const res = await axios.post('http://192.168.1.13:5000/api/register', data);
      console.log('Registration successful', res.data);
    } catch (error) {
      console.error('Error during submission', error);
    }
  },
}));
