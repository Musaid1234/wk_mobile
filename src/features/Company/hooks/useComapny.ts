import { useState, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/main';
import companyService from '../services/company.service';
import { 
  CompanyType, 
  CompanyTypesQueryParams,
  CreateCompanyPayload,
  BusinessFormData
} from '../types/company.types';
import { ToastAndroid, Platform, Alert } from 'react-native';


type NavigationProps = NativeStackNavigationProp<RootStackParamList>;

export const useCompany = () => {
  const navigation = useNavigation<NavigationProps>();
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [companyTypes, setCompanyTypes] = useState<CompanyType[]>([]);
  const [searchedCompanyTypes, setSearchedCompanyTypes] = useState<CompanyType[]>([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
  });
  
  const [businessData, setBusinessData] = useState<BusinessFormData>({
    name: '',
    companyTypeId: '',
    typeName: '',
    location: '',
    step: 1,
  });

  const fetchCompanyTypes = useCallback(async (params: CompanyTypesQueryParams = {}) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await companyService.getCompanyTypes({
        page: 1,
        limit: 10,
        ...params,
      });
      
      if (params.name) {
        setSearchedCompanyTypes(response.data);
      } else {
        setCompanyTypes(response.data);
      }
      
      setPagination(response.pagination);
      
      return response.data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch company types';
      setError(errorMessage);
      console.error('Error fetching company types:', err);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const searchCompanyTypes = useCallback(async (searchTerm: string) => {
    return fetchCompanyTypes({ name: searchTerm, page: 1, limit: 10 });
  }, [fetchCompanyTypes]);

  const updateBusinessData = useCallback((data: Partial<BusinessFormData>) => {
    setBusinessData(prev => ({ ...prev, ...data }));
  }, []);

  const goToNextStep = useCallback(() => {
    setBusinessData(prev => ({ ...prev, step: prev.step + 1 }));
  }, []);

  const goToPreviousStep = useCallback(() => {
    setBusinessData(prev => ({ ...prev, step: Math.max(1, prev.step - 1) }));
  }, []);

  const createBusiness = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const payload: CreateCompanyPayload = {
        name: businessData.name,
        companyTypeId: businessData.companyTypeId,
        location: businessData.location,
      };
      
      const response = await companyService.createCompany(payload);
      
      
      setBusinessData({
        name: '',
        companyTypeId: '',
        typeName: '',
        location: '',
        step: 1,
      });
      
      navigation.reset({
        index: 0,
        routes: [{ name: 'CompanySelection', params: { phoneNumber: '' } }],
      });
      
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create business';
      setError(errorMessage);
      console.error('Error creating business:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [businessData, navigation]);

  return {
    loading,
    error,
    companyTypes,
    searchedCompanyTypes,
    pagination,
    businessData,
    fetchCompanyTypes,
    searchCompanyTypes,
    updateBusinessData,
    goToNextStep,
    goToPreviousStep,
    createBusiness,
  };
};