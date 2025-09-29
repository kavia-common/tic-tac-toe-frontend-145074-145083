import { render, screen } from '@testing-library/react';
import App from './App';

test('renders brand title', () => {
  render(<App />);
  const brand = screen.getByText(/Tic Tac Toe/i);
  expect(brand).toBeInTheDocument();
});
