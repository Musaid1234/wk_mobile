// __tests__/Header.test.tsx
import React from 'react';
import { render } from '@testing-library/react-native';
import Header from '../src/components/common/Header';

jest.mock('../assets/images/Logo/WakandaBooksLogo.png', () => 'mocked-logo');
jest.mock('../assets/images/Icons/Global.png', () => 'mocked-globe');
jest.mock('../assets/images/Icons/Group.png', () => 'mocked-chevron');

describe('Header Component', () => {
  it('renders correctly', () => {
    const { toJSON } = render(<Header showLanguageToggle={true} />);
    expect(toJSON()).toBeTruthy();
  });
});