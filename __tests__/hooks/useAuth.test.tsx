import { renderHook, act } from '@testing-library/react-hooks';
import { useAuth } from '../../src/features/auth/hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import authService from '../../src/features/auth/services/auth.service';

// Mock functions for authService
const mockRequestOTP = jest.fn();
const mockVerifyOTP = jest.fn();

jest.mock('../../src/features/auth/services/auth.service', () => ({
  requestOTP: (...args: any[]) => mockRequestOTP(...args),
  verifyOTP: (...args: any[]) => mockVerifyOTP(...args)
}));

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn()
}));

describe('useAuth hook', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
    mockRequestOTP.mockClear();
    mockVerifyOTP.mockClear();
  });

  test('useAuth should be defined', () => {
    expect(useAuth).toBeDefined();
  });

  test('should request OTP successfully', async () => {
    mockRequestOTP.mockResolvedValueOnce({ 
      success: true, 
      data: { timer: 60 } 
    });

    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.requestOTP({
        phone: '1234567890',
        countryCode: '+1'
      });
    });

    expect(mockRequestOTP).toHaveBeenCalledWith({
      phone: '1234567890',
      countryCode: '+1'
    });
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
    expect(result.current.otpTimer).toBe(60);
  });

  test('should handle OTP request failure', async () => {
    const errorMessage = 'Network Error';
    mockRequestOTP.mockRejectedValueOnce(new Error(errorMessage));

    const { result } = renderHook(() => useAuth());

    await act(async () => {
      try {
        await result.current.requestOTP({
          phone: '1234567890',
          countryCode: '+1'
        });
      } catch (error) {
        expect(error.message).toBe(errorMessage);
      }
    });

    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBe(errorMessage);
  });

  test('should verify OTP successfully', async () => {
    const mockUser = { id: '1', name: 'Test User' };
    mockVerifyOTP.mockResolvedValueOnce({
      success: true,
      token: 'test-token',
      user: mockUser
    });

    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.verifyOTP({
        phone: '1234567890',
        countryCode: '+1',
        code: '123456'
      });
    });

    expect(mockVerifyOTP).toHaveBeenCalledWith({
      phone: '1234567890',
      countryCode: '+1',
      code: '123456'
    });
    expect(AsyncStorage.setItem).toHaveBeenCalledWith('authToken', 'test-token');
    expect(AsyncStorage.setItem).toHaveBeenCalledWith('userData', JSON.stringify(mockUser));
    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.userData).toEqual(mockUser);
  });

  test('should handle logout', async () => {
    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.logout();
    });

    expect(AsyncStorage.removeItem).toHaveBeenCalledWith('authToken');
    expect(AsyncStorage.removeItem).toHaveBeenCalledWith('userData');
    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.userData).toBeNull();
  });
});