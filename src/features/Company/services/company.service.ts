import HttpClient from '../../../services/api/httpClient';
import { API_CONFIG } from '../../../config/api.config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AUTH_STORAGE_KEYS } from '../../auth/hooks/useAuth';
import { 
  CompanyTypesPaginationResponse, 
  CompanyTypesQueryParams,
  CreateCompanyPayload,
  CreateCompanyResponse,
  CreateCompanyTypeResponse,
  CreateCompanyTypePayload
} from '../types/company.types';

class CompanyService {
  private static instance: CompanyService;
  private httpClient: HttpClient;

  private constructor() {
    this.httpClient = HttpClient.getInstance(
      `${API_CONFIG.BASE_URL}${API_CONFIG.API_VERSION}`,
      API_CONFIG.TIMEOUT
    );
  }

  static getInstance(): CompanyService {
    if (!CompanyService.instance) {
      CompanyService.instance = new CompanyService();
    }
    return CompanyService.instance;
  }

  private async getAuthHeaders(): Promise<Record<string, string>> {
    const token = await AsyncStorage.getItem(AUTH_STORAGE_KEYS.TOKEN);
    return {
      'Authorization': `Bearer ${token}`
    };
  }

  async getCompanyTypes(params: CompanyTypesQueryParams = {}): Promise<CompanyTypesPaginationResponse> {
    try {
      const queryParams = new URLSearchParams();
      if (params.name) queryParams.append('name', params.name);
      queryParams.append('page', String(params.page || 1));
      queryParams.append('limit', String(params.limit || 10));
      
      const endpoint = `/company-types?${queryParams.toString()}`;
      const headers = await this.getAuthHeaders();
      
      console.log('Getting company types:', endpoint);
      
      const response = await this.httpClient.get<CompanyTypesPaginationResponse>(
        endpoint,
        { headers }
      );
      
      if (!response.success) {
        throw new Error('Failed to fetch company types');
      }
      
      return response;
    } catch (error) {
      console.error('Error fetching company types:', error);
      throw this.handleError(error);
    }
  }

  async createCompany(payload: CreateCompanyPayload): Promise<CreateCompanyResponse> {
    try {
      const headers = await this.getAuthHeaders();
      
      console.log('Creating company with payload:', JSON.stringify(payload, null, 2));
      
      const response = await this.httpClient.post<CreateCompanyResponse>(
        '/companies',
        payload,
        { headers }
      );
      
      if (!response.success) {
        throw new Error(response.message || 'Failed to create company');
      }
      
      return response;
    } catch (error) {
      console.error('Error creating company:', error);
      throw this.handleError(error);
    }
  }

  async createCompanyType(payload: CreateCompanyTypePayload): Promise<CreateCompanyTypeResponse> {
    try {
      const headers = await this.getAuthHeaders();
      
      console.log('Creating company type with payload:', JSON.stringify(payload, null, 2));
      
      const response = await this.httpClient.post<CreateCompanyTypeResponse>(
        API_CONFIG.ENDPOINTS.COMPANY.CREATE_TYPE,
        payload,
        { headers }
      );
      
      if (!response.success) {
        throw new Error(response.message || 'Failed to create company type');
      }
      
      return response;
    } catch (error) {
      console.error('Error creating company type:', error);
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

export default CompanyService.getInstance();