interface APIConfig {
    BASE_URL: string;
    TIMEOUT: number;
    API_VERSION: string;
    ENDPOINTS: {
      AUTH: {
        REQUEST_OTP: string;
        VERIFY_OTP: string;
      };
      COMPANY: {
        CREATE: string;
        TYPES: string;
        CREATE_TYPE: string;
      };
      PRODUCT: {
        ITEMS: string;
        UNITS: string;
        CATEGORIES: string;
        WAREHOUSES: string;
      };
    };
  }
  
  const API_CONFIG: APIConfig = {
    BASE_URL: 'https://wbapi.titandeploy.net',
    TIMEOUT: 30000,
    API_VERSION: '/api/v1',
    ENDPOINTS: {
      AUTH: {
        REQUEST_OTP: '/auth/request-otp',
        VERIFY_OTP: '/auth/verify-otp',
      },
      COMPANY: {
        CREATE: '/companies',
        TYPES: '/company-types',
        CREATE_TYPE: '/company-types',
      },
      PRODUCT: {
        ITEMS: '/items',
        UNITS: '/units',
        CATEGORIES: '/categories',
        WAREHOUSES: '/warehouses',
      },
    },
  };
  
  export const getApiUrl = (endpoint: string): string => {
    return `${API_CONFIG.BASE_URL}${API_CONFIG.API_VERSION}${endpoint}`;
  };
  
  export { API_CONFIG };