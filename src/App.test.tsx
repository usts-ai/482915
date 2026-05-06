jest.mock('framer-motion', () => require('./framerMotionJestMock'));

import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le titre de la marque', () => {
  render(<App />);
  expect(screen.getAllByText(/Africa Smart Market/i).length).toBeGreaterThan(0);
});
