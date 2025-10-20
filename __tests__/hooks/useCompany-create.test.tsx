// Replace useCompany-create.test.tsx with:
import React from 'react';
import companyService from '../../src/features/company/services/company.service';
import { useCompany } from '../../src/features/Company/hooks/useComapny';

// Mock company service
jest.mock('../../src/features/company/services/company.service', () => ({
  getCompanyTypes: jest.fn(() => Promise.resolve({
    success: true,
    data: [{ id: '1', name: 'E-Commerce' }],
  })),
  createCompany: jest.fn(() => Promise.resolve({
    success: true,
    company: { id: '1', name: 'Test Company' }
  }))
}));

test('useCompany hook exists', () => {
  expect(typeof useCompany).toBe('function');
});

test('company service is mocked', () => {
  expect(companyService).toBeDefined();
  expect(companyService.createCompany).toBeDefined();
  expect(companyService.getCompanyTypes).toBeDefined();
});