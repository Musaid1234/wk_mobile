import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import authService from '../services/auth.service';
import { 
  RequestOTPPayload, 
  VerifyOTPPayload, 
  VerifyOTPResponse,
  User 
} from '../types/auth.types';

export const AUTH_STORAGE_KEYS = {
  TOKEN: 'authToken',
  USER_DATA: 'userData',
  PHONE: 'userPhone',
}

const AuthContext = createContext<{
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  userData: User | null;
  userPhone: string | null;
  requestOTP: (payload: RequestOTPPayload) => Promise<any>;
  verifyOTP: (payload: VerifyOTPPayload) => Promise<any>;
  logout: () => Promise<void>;
  checkAuthStatus: () => Promise<void>;
  user: {
    name: string | null;
    company: string | null;
  };
  authenticate: () => Promise<void>;
}>({
  isAuthenticated: false,
  loading: true,
  error: null, 
  userData: null,
  userPhone: null,
  requestOTP: async () => {},
  verifyOTP: async () => {},
  logout: async () => {},
  checkAuthStatus: async () => {},
  user: {
    name: null,
    company: null,
  },
  authenticate: async () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState<User | null>(null);
  const [userPhone, setUserPhone] = useState<string | null>(null);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = await AsyncStorage.getItem(AUTH_STORAGE_KEYS.TOKEN);
      const userDataStr = await AsyncStorage.getItem(AUTH_STORAGE_KEYS.USER_DATA);
      const phone = await AsyncStorage.getItem(AUTH_STORAGE_KEYS.PHONE);
      
      console.log('Auth check - Token:', token);
      console.log('Auth check - User data exists:', !!userDataStr);
      
      if (token && userDataStr) {
        const parsedUserData = JSON.parse(userDataStr) as User;
        setUserData(parsedUserData);
        setIsAuthenticated(true);
        setUserPhone(phone);
      } else {
        setIsAuthenticated(false);
        setUserData(null);
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
      setIsAuthenticated(false);
      setUserData(null);
    } finally {
      setLoading(false);
    }
  };

  const requestOTP = async (payload: RequestOTPPayload) => {
    const response = await authService.requestOTP(payload);
    
    await AsyncStorage.setItem(AUTH_STORAGE_KEYS.PHONE, payload.phone);
    setUserPhone(payload.phone);
    
    return response;
  };

  const verifyOTP = async (payload: VerifyOTPPayload) => {
    try {
      const response = await authService.verifyOTP(payload);
      
      if (response.success && response.token) {
        await storeAuthData(response);
        setUserData(response.user);
      }
      
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      throw err;
    }
  };

  const authenticate = async () => {
    setIsAuthenticated(true)
  }

  const storeAuthData = async (data: VerifyOTPResponse) => {
    await AsyncStorage.setItem(AUTH_STORAGE_KEYS.TOKEN, data.token);
    await AsyncStorage.setItem(AUTH_STORAGE_KEYS.USER_DATA, JSON.stringify(data.user));
  };

  const logout = async () => {
    try {
      setLoading(true);
      await AsyncStorage.removeItem(AUTH_STORAGE_KEYS.TOKEN);
      await AsyncStorage.removeItem(AUTH_STORAGE_KEYS.USER_DATA);
      setIsAuthenticated(false);
      setUserData(null);
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      setLoading(false);
    }
  };

  return <AuthContext.Provider value={{
      isAuthenticated,
      loading,
      error,
      userData,
      userPhone,
      requestOTP,
      verifyOTP,
      logout,
      checkAuthStatus,
      user: {
        name: userData?.name,
        company: userData?.company,
      },
      authenticate
  }}>
    {children}
  </AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};