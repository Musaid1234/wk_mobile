// src/features/products/services/product.service.ts

import HttpClient from '../../../services/api/httpClient';
import { API_CONFIG } from '../../../config/api.config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AUTH_STORAGE_KEYS } from '../../auth/hooks/useAuth';
import { 
  UnitsResponse, 
  CategoriesResponse, 
  CreateProductPayload, 
  CreateProductResponse,
  CreateCategoryPayload,
  WarehousesResponse
} from '../types/product.types';

class ProductService {
  private static instance: ProductService;
  private httpClient: HttpClient;

  private constructor() {
    this.httpClient = HttpClient.getInstance(
      `${API_CONFIG.BASE_URL}${API_CONFIG.API_VERSION}`,
      API_CONFIG.TIMEOUT
    );
  }

  static getInstance(): ProductService {
    if (!ProductService.instance) {
      ProductService.instance = new ProductService();
    }
    return ProductService.instance;
  }

  private async getAuthHeaders(): Promise<Record<string, string>> {
    const token = await AsyncStorage.getItem(AUTH_STORAGE_KEYS.TOKEN);
    return {
      'Authorization': `Bearer ${token}`
    };
  }

  async getUnits(page: number = 1, limit: number = 50): Promise<UnitsResponse> {
    try {
      const headers = await this.getAuthHeaders();
      const queryParams = new URLSearchParams();
      queryParams.append('page', String(page));
      queryParams.append('limit', String(limit));
      
      const endpoint = `/units?${queryParams.toString()}`;
      
      console.log('Getting units:', endpoint);
      
      const response = await this.httpClient.get<UnitsResponse>(
        endpoint,
        { headers }
      );
      
      if (!response.success) {
        throw new Error('Failed to fetch units');
      }
      
      return response;
    } catch (error) {
      console.error('Error fetching units:', error);
      throw this.handleError(error);
    }
  }

  async getCategories(page: number = 1, limit: number = 50, searchTerm?: string): Promise<CategoriesResponse> {
    try {
      const headers = await this.getAuthHeaders();
      const queryParams = new URLSearchParams();
      queryParams.append('page', String(page));
      queryParams.append('limit', String(limit));
      
      if (searchTerm) {
        queryParams.append('name', searchTerm);
      }
      
      const endpoint = `/categories?${queryParams.toString()}`;
      
      console.log('Getting categories:', endpoint);
      
      const response = await this.httpClient.get<CategoriesResponse>(
        endpoint,
        { headers }
      );
      
      if (!response.success) {
        throw new Error('Failed to fetch categories');
      }
      
      return response;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw this.handleError(error);
    }
  }

  async createCategory(payload: CreateCategoryPayload): Promise<any> {
    try {
      const headers = await this.getAuthHeaders();
      
      console.log('Creating category with payload:', JSON.stringify(payload, null, 2));
      
      const response = await this.httpClient.post<any>(
        '/categories',
        payload,
        { headers }
      );
      
      if (!response.success) {
        throw new Error(response.message || 'Failed to create category');
      }
      
      return response;
    } catch (error) {
      console.error('Error creating category:', error);
      throw this.handleError(error);
    }
  }

  async getWarehouses(page: number = 1, limit: number = 50): Promise<WarehousesResponse> {
    try {
      const headers = await this.getAuthHeaders();
      const queryParams = new URLSearchParams();
      queryParams.append('page', String(page));
      queryParams.append('limit', String(limit));
      
      const endpoint = `/warehouses?${queryParams.toString()}`;
      
      console.log('Getting warehouses:', endpoint);
      
      const response = await this.httpClient.get<WarehousesResponse>(
        endpoint,
        { headers }
      );
      
      if (!response.success) {
        throw new Error('Failed to fetch warehouses');
      }
      
      return response;
    } catch (error) {
      console.error('Error fetching warehouses:', error);
      throw this.handleError(error);
    }
  }

  async createProduct(payload: CreateProductPayload): Promise<CreateProductResponse> {
    try {
      const headers = await this.getAuthHeaders();
      
      const contentTypeHeaders = payload instanceof FormData 
        ? headers 
        : { ...headers, 'Content-Type': 'application/json' };
      
      console.log('Creating product with payload:', 
        payload instanceof FormData ? 'FormData (contents not shown)' : JSON.stringify(payload, null, 2));
      
      const response = await this.httpClient.post<CreateProductResponse>(
        '/items',
        payload,
        { headers: contentTypeHeaders }
      );
      
      if (!response.success) {
        throw new Error(response.message || 'Failed to create product');
      }
      
      return response;
    } catch (error) {
      console.error('Error creating product:', error);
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

  // Utility function to generate barcode
  getCompanyPrefix(): string {
    // In a real implementation, this would get company info from storage
    // For now, returning a default prefix
    return 'WB';
  }
  
  generateTimestampBarcode(): string {
    const prefix = this.getCompanyPrefix();
    return `${prefix}-${Date.now()}`;
  }
}

export default ProductService.getInstance();