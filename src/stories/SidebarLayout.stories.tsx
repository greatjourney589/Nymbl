import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import SidebarLayout from '../layouts/SidebarLayout';

// Create a fresh query client for each story
const createQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: { retry: false },
    mutations: { retry: false },
  },
});

// Decorator to provide all necessary context
const withProviders = (Story: React.ComponentType) => (
  <QueryClientProvider client={createQueryClient()}>
    <BrowserRouter>
      <Story />
    </BrowserRouter>
  </QueryClientProvider>
);

export default {
  title: 'Layouts/SidebarLayout',
  component: SidebarLayout,
  decorators: [withProviders],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'The main application layout with sidebar navigation and content area.',
      },
    },
  },
};

// Default story showing the layout
export const Default = () => <SidebarLayout />;

Default.storyName = 'Default Layout';
Default.parameters = {
  docs: {
    description: {
      story: 'Shows the complete application layout with sidebar and main content area.',
    },
  },
};

// Story showing collapsed sidebar
export const CollapsedSidebar = () => {

  React.useEffect(() => {
    // Simulate collapsed sidebar
    const sidebar = document.querySelector('[data-testid="sidebar"]');
    if (sidebar) {
      sidebar.classList.add('collapsed');
    }
  }, []);

  return <SidebarLayout />;
};

CollapsedSidebar.storyName = 'Collapsed Sidebar';
CollapsedSidebar.parameters = {
  docs: {
    description: {
      story: 'Shows the layout with a collapsed sidebar for mobile or compact view.',
    },
  },
};

// Story showing different active states
export const WithActiveNavigation = () => {
  React.useEffect(() => {
    // Simulate active navigation state
    const navItems = document.querySelectorAll('[data-testid="nav-item"]');
    if (navItems.length > 0) {
      navItems[1]?.classList.add('active');
    }
  }, []);

  return <SidebarLayout />;
};

WithActiveNavigation.storyName = 'With Active Navigation';
WithActiveNavigation.parameters = {
  docs: {
    description: {
      story: 'Shows the layout with an active navigation item highlighted.',
    },
  },
};

// Story showing loading state
export const LoadingState = () => {
  return <SidebarLayout />;
};

LoadingState.storyName = 'Loading State';
LoadingState.parameters = {
  docs: {
    description: {
      story: 'Shows the layout during loading states.',
    },
  },
};

// Interactive story with controls
export const Interactive = () => {
  const [currentRoute, setCurrentRoute] = React.useState('/');

  return (
    <div>
      <div className="fixed top-4 right-4 z-50 bg-white p-4 rounded-lg shadow-lg">
        <h3 className="text-sm font-medium mb-2">Navigation Controls</h3>
        <div className="space-y-2">
          <button
            onClick={() => setCurrentRoute('/')}
            className={`block w-full text-left px-2 py-1 rounded text-sm ${
              currentRoute === '/' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setCurrentRoute('/orders')}
            className={`block w-full text-left px-2 py-1 rounded text-sm ${
              currentRoute === '/orders' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'
            }`}
          >
            Orders
          </button>
          <button
            onClick={() => setCurrentRoute('/customers')}
            className={`block w-full text-left px-2 py-1 rounded text-sm ${
              currentRoute === '/customers' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'
            }`}
          >
            Customers
          </button>
        </div>
      </div>
      <SidebarLayout />
    </div>
  );
};

Interactive.storyName = 'Interactive';
Interactive.parameters = {
  docs: {
    description: {
      story: 'Interactive story with controls to simulate navigation.',
    },
  },
}; 