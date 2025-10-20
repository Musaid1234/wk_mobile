// Company Types API
export interface CompanyType {
    id: string;
    name: string;
    description: string;
  }
  
  export interface CompanyTypesPaginationResponse {
    success: boolean;
    data: CompanyType[];
    pagination: {
      total: number;
      page: number;
      limit: number;
      totalPages: number;
    };
  }
  
  export interface CompanyTypesQueryParams {
    name?: string;
    page?: number;
    limit?: number;
  }
  
  export interface CreateCompanyPayload {
    name: string;
    companyTypeId: string;
    location: string;
  }
  
  export interface Company {
    id: string;
    name: string;
    industry: string | null;
    companyTypeId: string;
    location: string;
    deletedAt: string | null;
    createdAt: string;
  }
  
  export interface UserAssignment {
    id: string;
    userId: string;
    companyId: string;
    role: string;
    createdAt: string;
  }
  
  export interface CreateCompanyResponse {
    success: boolean;
    message: string;
    company: Company;
    userAssignment: UserAssignment;
  }
  
  export interface BusinessFormData {
    name: string;
    companyTypeId: string;
    typeName: string;
    location: string;
    step: number;
  }

  export interface CreateCompanyTypeResponse {
    success: boolean;
    data: CompanyType;
    message?: string;
  }
  
  export interface CreateCompanyTypePayload {
    name: string;
  }