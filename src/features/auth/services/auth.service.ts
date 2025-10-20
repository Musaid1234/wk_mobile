import HttpClient from '../../../services/api/httpClient';
import { API_CONFIG } from '../../../config/api.config';
import { 
  RequestOTPPayload, 
  VerifyOTPPayload, 
  RequestOTPResponse, 
  VerifyOTPResponse 
} from '../types/auth.types';

class AuthService {
  private static instance: AuthService;
  private httpClient: HttpClient;

  private constructor() {
    this.httpClient = HttpClient.getInstance(
      `${API_CONFIG.BASE_URL}${API_CONFIG.API_VERSION}`,
      API_CONFIG.TIMEOUT
    );
  }

  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  async requestOTP(payload: RequestOTPPayload): Promise<RequestOTPResponse> {
    try {
      const cleanPayload = {
        phone: payload.phone.replace(/\s+/g, ''),
        countryCode: payload.countryCode.startsWith('+') 
          ? payload.countryCode.replace(/\s+/g, '')
          : `+${payload.countryCode.replace(/\s+/g, '').replace('+', '')}`
      };
    
      console.log('Request URL:', `${API_CONFIG.BASE_URL}${API_CONFIG.API_VERSION}${API_CONFIG.ENDPOINTS.AUTH.REQUEST_OTP}`);
      console.log('Request Payload:', JSON.stringify(cleanPayload, null, 2));
      
      const response = await this.httpClient.post<RequestOTPResponse>(
        API_CONFIG.ENDPOINTS.AUTH.REQUEST_OTP,
        cleanPayload
      );
      
      if (!response.success) {
        throw new Error(response.message || 'Failed to send OTP');
      }
      
      return response;
    } catch (error) {
      console.error('OTP Request Error:', error);
      throw this.handleError(error);
    }
  }

  async verifyOTP(payload: VerifyOTPPayload): Promise<VerifyOTPResponse> {
    try {
      const cleanPayload = {
        phone: payload.phone.replace(/\s+/g, ''),
        countryCode: payload.countryCode.startsWith('+') 
          ? payload.countryCode.replace(/\s+/g, '')
          : `+${payload.countryCode.replace(/\s+/g, '').replace('+', '')}`,
        code: payload.code.replace(/\s+/g, '')
      };
      
      console.log('Verify OTP URL:', `${API_CONFIG.BASE_URL}${API_CONFIG.API_VERSION}/auth/verify-otp`);
      console.log('Verify OTP Payload:', JSON.stringify(cleanPayload, null, 2));
      
      const response = await this.httpClient.post<VerifyOTPResponse>(
        '/auth/verify-otp',
        cleanPayload
      );
      
      if (!response.success) {
        throw new Error(response.message || 'OTP verification failed');
      }
      
      return response;
    } catch (error) {
      console.error('OTP Verification Error:', error);
      throw this.handleError(error);
    }
  }

  private handleError(error: any): Error {
    if (error instanceof Error) {
      return new Error(error.message || 'Request failed');
    }
    
    if (typeof error === 'object' && error !== null) {
      return new Error(error.message || JSON.stringify(error) || 'Request failed');
    }
    
    return new Error('Network request failed');
  }
}

export default AuthService.getInstance();