// __tests__/components/Header.test.tsx
import React from 'react';
import { render } from '@testing-library/react-native';

// Mock dependencies
jest.mock('../../src/components/common/LanguageDropdown', () => 'LanguageDropdown');

// Import the Header component
import Header from '../../src/components/common/Header';

describe('Header Component', () => {
  test('can be imported', () => {
    expect(Header).toBeDefined();
  });
});