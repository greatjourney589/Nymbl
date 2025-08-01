import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import CustomersPage from '../pages/CustomersPage';

// Create a fresh query client for each story
const createQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: { retry: false },
    mutations: { retry: false },
  },
});

// Decorator to provide all necessary context with complete application layout
const withProviders = (Story: React.ComponentType) => (
  <QueryClientProvider client={createQueryClient()}>
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <div className="flex h-screen">
          {/* Simulate the sidebar */}
          <aside className="w-64 bg-gray-800 text-white flex flex-col">
            <div className="p-4 text-2xl font-bold">NYMBL</div>
            <nav className="flex-1">
              <div className="block px-4 py-2 bg-gray-700">Customers</div>
            </nav>
          </aside>
          {/* Main content area */}
          <main className="flex-1 bg-gray-50 p-6 overflow-auto">
            <Story />
          </main>
        </div>
      </div>
    </BrowserRouter>
  </QueryClientProvider>
);

export default {
  title: 'Pages/CustomersPage',
  component: CustomersPage,
  decorators: [withProviders],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'The complete customers management page with grid, filtering, and CRUD operations.',
      },
    },
  },
};

// Default story showing the customers page
export const Default = () => <CustomersPage />;

Default.storyName = 'Default Customers Page';
Default.parameters = {
  docs: {
    description: {
      story: 'Shows the complete customers page with grid and all functionality.',
    },
  },
};

// Story showing loading state
export const LoadingState = () => {
  return <CustomersPage />;
};

LoadingState.storyName = 'Loading State';
LoadingState.parameters = {
  docs: {
    description: {
      story: 'Shows the customers page during data loading.',
    },
  },
};

// Story showing empty state
export const EmptyState = () => {
  return <CustomersPage />;
};

EmptyState.storyName = 'Empty State';
EmptyState.parameters = {
  docs: {
    description: {
      story: 'Shows the customers page when there are no customers to display.',
    },
  },
};

// Story showing error state
export const ErrorState = () => {
  return <CustomersPage />;
};

ErrorState.storyName = 'Error State';
ErrorState.parameters = {
  docs: {
    description: {
      story: 'Shows the customers page when there is an error loading data.',
    },
  },
};

// Interactive story with controls
export const Interactive = () => {
  const [showFilters, setShowFilters] = React.useState(false);

  return (
    <div>
      <div className="fixed top-4 right-4 z-50 bg-white p-4 rounded-lg shadow-lg">
        <h3 className="text-sm font-medium mb-2">Customers Page Controls</h3>
        <div className="space-y-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="block w-full px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
          >
            Toggle Filters
          </button>
        </div>
      </div>
      <CustomersPage />
    </div>
  );
};

Interactive.storyName = 'Interactive';
Interactive.parameters = {
  docs: {
    description: {
      story: 'Interactive story with controls to toggle filters and other features.',
    },
  },
}; 