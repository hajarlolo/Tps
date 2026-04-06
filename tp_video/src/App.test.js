import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the user dashboard', () => {
  render(<App />);
  expect(screen.getByText(/gestion des utilisateurs/i)).toBeInTheDocument();
});
