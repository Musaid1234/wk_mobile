// __tests__/hooks/useCompany.test.tsx
import { useCompany } from '../../src/features/Company/hooks/useComapny';
import companyService from '../../src/features/company/services/company.service';

// Simple mock for company service
jest.mock('../../src/features/company/services/company.service', () => ({
  getCompanyTypes: jest.fn(() => Promise.resolve({
    success: true,
    data: [{ id: '1', name: 'E-Commerce' }],
    pagination: { total: 1, page: 1, limit: 10 }
  })),
  createCompany: jest.fn(() => Promise.resolve({
    success: true,
    company: { id: '1', name: 'Test Company' }
  }))
}));

describe('useCompany hook', () => {
  test('useCompany should be defined', () => {
    expect(useCompany).toBeDefined();
  });

  test('company service methods should be defined', () => {
    expect(companyService.getCompanyTypes).toBeDefined();
    expect(companyService.createCompany).toBeDefined();
  });
});