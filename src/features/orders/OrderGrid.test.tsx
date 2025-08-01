import { render, screen, fireEvent } from '@testing-library/react';
import OrderGrid from './OrderGrid';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useOrderModalStore } from '../../state/orderStore';

function setup() {
  const queryClient = new QueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <OrderGrid />
    </QueryClientProvider>
  );
}

test('Add Order button opens modal', () => {
  setup();
  fireEvent.click(screen.getByText(/Add Order/i));
  expect(useOrderModalStore.getState().isOpen).toBe(true);
}); 