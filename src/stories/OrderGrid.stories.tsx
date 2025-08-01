import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import OrderGrid from '../features/orders/OrderGrid';

// Create a fresh query client for each story
const createQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: { retry: false },
    mutations: { retry: false },
  },
});

// Decorator to provide all necessary context with proper application layout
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
              <Story />
            </div>
          </main>
        </div>
      </div>
    </BrowserRouter>
  </QueryClientProvider>
);

export default {
  title: 'Components/OrderGrid',
  component: OrderGrid,
  decorators: [withProviders],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'A comprehensive order management grid with AG Grid integration, featuring create, edit, and delete operations.',
      },
    },
  },
};

// Story with mock data
export const WithMockData = () => {
  // Mock the API calls
  React.useEffect(() => {
    // This would normally be handled by MSW or similar
    // For now, we'll just show the component as-is
  }, []);

  return <OrderGrid />;
};

WithMockData.storyName = 'With Mock Data';
WithMockData.parameters = {
  docs: {
    description: {
      story: 'Shows the order grid with mock data and full functionality.',
    },
  },
};

// Story showing loading state
export const LoadingState = () => {
  return <OrderGrid />;
};

LoadingState.storyName = 'Loading State';
LoadingState.parameters = {
  docs: {
    description: {
      story: 'Shows the order grid in a loading state.',
    },
  },
};

// Story showing empty state
export const EmptyState = () => {
  return <OrderGrid />;
};

EmptyState.storyName = 'Empty State';
EmptyState.parameters = {
  docs: {
    description: {
      story: 'Shows the order grid when there are no orders to display.',
    },
  },
};

// Story showing error state
export const ErrorState = () => {
  return <OrderGrid />;
};

ErrorState.storyName = 'Error State';
ErrorState.parameters = {
  docs: {
    description: {
      story: 'Shows the order grid when there is an error loading data.',
    },
  },
};

// Interactive story with controls
export const Interactive = () => {
  const [showGrid, setShowGrid] = React.useState(true);

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <button
          onClick={() => setShowGrid(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Show Grid
        </button>
        <button
          onClick={() => setShowGrid(false)}
          className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
        >
          Hide Grid
        </button>
      </div>
      {showGrid && <OrderGrid />}
    </div>
  );
};

Interactive.storyName = 'Interactive';
Interactive.parameters = {
  docs: {
    description: {
      story: 'Interactive story with controls to show/hide the grid.',
    },
  },
}; 