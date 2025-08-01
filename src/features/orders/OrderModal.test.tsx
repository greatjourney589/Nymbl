import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import OrderModal from './OrderModal';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useOrderModalStore } from '../../state/orderStore';

function setup() {
  const queryClient = new QueryClient();
  useOrderModalStore.getState().openModal();
  useOrderModalStore.getState().setEditingOrder(null);
  return render(
    <QueryClientProvider client={queryClient}>
      <OrderModal />
    </QueryClientProvider>
  );
}

test('shows validation error if customer is empty', async () => {
  setup();
  fireEvent.change(screen.getByLabelText(/Customer/i), { target: { value: '' } });
  fireEvent.click(screen.getByText(/Create/i));
  expect(await screen.findByText(/Customer is required/i)).toBeInTheDocument();
});

test('shows success message on create', async () => {
  setup();
  fireEvent.change(screen.getByLabelText(/Customer/i), { target: { value: 'Test Customer' } });
  fireEvent.click(screen.getByText(/Create/i));
  await waitFor(() => expect(screen.getByText(/Order created successfully/i)).toBeInTheDocument());
}); 