// Request Types
export interface RequestOTPPayload {
    phone: string;
    countryCode: string;
  }
  
  export interface VerifyOTPPayload extends RequestOTPPayload {
    code: string;
  }
  
  // Response Types
  export interface RequestOTPResponse {
    success: boolean;
    message: string;
    data: {
      timer: number;
    };
  }
  
  export interface UserCompany {
    id: string;
    name: string;
    industry: string | null;
    companyTypeId: string;
    location: string;
    deletedAt: string | null;
    createdAt: string;
  }
  
  export interface User {
    id: string;
    phone: string;
    firstName: string;
    lastName: string;
    email: string | null;
    countryId: string | null;
    country: string | null;
    countryCode: string;
    language: string;
  }
  
  export interface VerifyOTPResponse {
    success: boolean;
    message: string;
    token: string;
    user: User;
    userCompanies: UserCompany[];
  }