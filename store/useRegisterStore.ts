import { create } from 'zustand';

interface RegisterFormData {
  // Étape 1 – Informations personnelles
  gender: string;
  civility: string;
  birthDate: string;
  firstName: string;
  fatherName: string;
  grandFatherName: string;
  lastName: string;
  motherName: string;
  nationality: string;
  otherNationality: string;

  // Étape 2 – Informations CIN
  cinType: string;
  cinNumber: string;
  cinDate: string;
  cinLocation: string;

  // Étape 3 – Infos sociales et contact
  phone: string;
  email: string;
  city: string;
  postalCode: string;
  region: string;
  country: string;
  maritalStatus: string;
  profession: string;
  income: string;

  // Étape 4 – Déclarations
  politicallyExposed: string;
  isBeneficiary: string;
  hasProxy: string;
  hasOtherBanks: string;
  otherBanksNames: string;

  // Étape 5 – Documents
  cinFront: string | null;
  cinBack: string | null;
}

interface RegisterStore {
  form: RegisterFormData;
  updateField: (field: keyof RegisterFormData, value: any) => void;
  resetForm: () => void;
}

const defaultValues: RegisterFormData = {
  // Étape 1
  gender: '',
  civility: '',
  birthDate: '',
  firstName: '',
  fatherName: '',
  grandFatherName: '',
  lastName: '',
  motherName: '',
  nationality: '',
  otherNationality: '',

  // Étape 2
  cinType: '',
  cinNumber: '',
  cinDate: '',
  cinLocation: '',

  // Étape 3
  phone: '',
  email: '',
  city: '',
  postalCode: '',
  region: '',
  country: '',
  maritalStatus: '',
  profession: '',
  income: '',

  // Étape 4
  politicallyExposed: '',
  isBeneficiary: '',
  hasProxy: '',
  hasOtherBanks: '',
  otherBanksNames: '',

  // Étape 5
  cinFront: null,
  cinBack: null,
};

export const useRegisterStore = create<RegisterStore>((set) => ({
  form: defaultValues,
  updateField: (field, value) =>
    set((state) => ({
      form: {
        ...state.form,
        [field]: value,
      },
    })),
  resetForm: () => set({ form: defaultValues }),
}));
