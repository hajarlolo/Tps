import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import App from './App';
import { store } from './store/store';

test('renders tennis score controls', () => {
  render(
    <Provider store={store}>
      <App />
    </Provider>
  );

  expect(screen.getByText(/Point Joueur 1/i)).toBeInTheDocument();
  expect(screen.getByText(/Point Joueur 2/i)).toBeInTheDocument();
  expect(screen.getByText(/Pause \/ Reprendre/i)).toBeInTheDocument();
});
