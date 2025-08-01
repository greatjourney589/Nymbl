import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import OrderModal from '../features/orders/OrderModal';
import { useOrderModalStore } from '../state/orderStore';
import { IOrder } from '../features/orders/orderTypes';

// Create a fresh query client for each story
const createQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: { retry: false },
    mutations: { retry: false },
  },
});

// Decorator to provide all necessary context with proper styling
const withProviders = (Story: React.ComponentType) => (
  <QueryClientProvider client={createQueryClient()}>
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <div className="flex h-screen">
          {/* Simulate the sidebar */}
          <aside className="w-64 bg-gray-800 text-white flex flex-col">
            <div className="p-4 text-2xl font-bold">NYMBL</div>
            <nav className="flex-1">
              <div className="block px-4 py-2 bg-gray-700">Orders</div>
            </nav>
          </aside>
          {/* Main content area */}
          <main className="flex-1 bg-gray-50 p-6 overflow-auto">
            <div className="bg-white rounded-lg shadow p-6">
              <h1 className="text-2xl font-bold mb-4">Orders</h1>
              <div className="mb-4">
                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                  Add Order
                </button>
              </div>
              <Story />
            </div>
          </main>
        </div>
      </div>
    </BrowserRouter>
  </QueryClientProvider>
);

export default {
  title: 'Components/OrderModal',
  component: OrderModal,
  decorators: [withProviders],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'A modal component for creating and editing orders with form validation and API integration.',
      },
    },
  },
};

// Story for creating a new order
export const CreateNewOrder = () => {
  React.useEffect(() => {
    // Open modal for creating new order
    useOrderModalStore.getState().openModal();
  }, []);

  return <OrderModal />;
};

CreateNewOrder.storyName = 'Create New Order';
CreateNewOrder.parameters = {
  docs: {
    description: {
      story: 'Shows the modal in create mode with empty form fields.',
    },
  },
};

// Story for editing an existing order
export const EditExistingOrder = () => {
  React.useEffect(() => {
    // Open modal for editing existing order
    const mockOrder: IOrder = {
      id: '1',
      customer: 'John Doe',
      status: 'Shipped',
    };
    useOrderModalStore.getState().editModal(mockOrder);
  }, []);

  return <OrderModal />;
};

EditExistingOrder.storyName = 'Edit Existing Order';
EditExistingOrder.parameters = {
  docs: {
    description: {
      story: 'Shows the modal in edit mode with pre-filled form fields.',
    },
  },
};

// Interactive story with controls
export const Interactive = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [editingOrder, setEditingOrder] = React.useState<IOrder | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      if (editingOrder) {
        useOrderModalStore.getState().editModal(editingOrder);
      } else {
        useOrderModalStore.getState().openModal();
      }
    } else {
      useOrderModalStore.getState().closeModal();
    }
  }, [isOpen, editingOrder]);

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <button
          onClick={() => {
            setEditingOrder(null);
            setIsOpen(true);
          }}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Open Create Modal
        </button>
        <button
          onClick={() => {
            setEditingOrder({
              id: '1',
              customer: 'Jane Smith',
              status: 'Delivered',
            });
            setIsOpen(true);
          }}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Open Edit Modal
        </button>
        <button
          onClick={() => setIsOpen(false)}
          className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
        >
          Close Modal
        </button>
      </div>
      <OrderModal />
    </div>
  );
};

Interactive.storyName = 'Interactive';
Interactive.parameters = {
  docs: {
    description: {
      story: 'Interactive story with buttons to control modal states.',
    },
  },
}; 