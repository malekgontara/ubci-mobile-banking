import axios from 'axios';

interface LoginData {
  identifier: string;
  code: string;
}

interface LoginResponse {
  success: boolean;
  role?: string;
  token?: string;
  message?: string;
}

export const loginUser = async (data: LoginData): Promise<LoginResponse> => {
  try {
    const response = await axios.post<LoginResponse>(
      'http://192.168.1.13:5000/api/auth/login',
      {
        identifier: data.identifier,
        code: data.code,
      }
    );
    return response.data;
  } catch (error: any) {
    console.error('Login error:', error.message);
    return {
      success: false,
      message: error.response?.data?.message || 'Erreur réseau ou serveur.',
    };
  }
};
