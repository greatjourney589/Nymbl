import React from 'react';
import type { OrderStatus } from '../features/orders/orderTypes';

interface StatusBadgeProps {
  status: OrderStatus;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'outline' | 'solid';
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ 
  status, 
  size = 'md', 
  variant = 'default' 
}) => {
  const getColorClasses = (status: OrderStatus, variant: string) => {
    const baseColors = {
      Pending: 'yellow',
      Shipped: 'blue', 
      Delivered: 'green'
    };
    
    const color = baseColors[status];
    
    switch (variant) {
      case 'outline':
        return `border border-${color}-300 text-${color}-700 bg-${color}-50`;
      case 'solid':
        return `bg-${color}-600 text-white`;
      default:
        return `bg-${color}-200 text-${color}-800`;
    }
  };

  const getSizeClasses = (size: string) => {
    switch (size) {
      case 'sm':
        return 'px-1.5 py-0.5 text-xs';
      case 'lg':
        return 'px-3 py-1.5 text-sm';
      default:
        return 'px-2 py-1 text-xs';
    }
  };

  return (
    <span 
      className={`
        inline-flex items-center justify-center rounded-full font-semibold
        ${getColorClasses(status, variant)}
        ${getSizeClasses(size)}
      `}
    >
      {status}
    </span>
  );
};

export default {
  title: 'Components/OrderStatusCell',
  component: StatusBadge,
  parameters: {
    docs: {
      description: {
        component: 'A badge component for displaying order status with different colors and variants.',
      },
    },
  },
  argTypes: {
    status: {
      control: { type: 'select' },
      options: ['Pending', 'Shipped', 'Delivered'],
      description: 'The status to display',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'The size of the badge',
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'outline', 'solid'],
      description: 'The visual variant of the badge',
    },
  },
};

// Default story with controls
export const Default = {
  args: {
    status: 'Pending',
    size: 'md',
    variant: 'default',
  },
};

// Story showing all statuses
export const AllStatuses = () => (
  <div className="space-y-4">
    <div className="flex gap-2 items-center">
      <StatusBadge status="Pending" />
      <StatusBadge status="Shipped" />
      <StatusBadge status="Delivered" />
    </div>
  </div>
);

AllStatuses.storyName = 'All Statuses';
AllStatuses.parameters = {
  docs: {
    description: {
      story: 'Shows all three order statuses with their respective colors.',
    },
  },
};

// Story showing different sizes
export const DifferentSizes = () => (
  <div className="space-y-4">
    <div className="flex gap-4 items-center">
      <div className="text-sm font-medium">Small:</div>
      <StatusBadge status="Pending" size="sm" />
      <StatusBadge status="Shipped" size="sm" />
      <StatusBadge status="Delivered" size="sm" />
    </div>
    <div className="flex gap-4 items-center">
      <div className="text-sm font-medium">Medium:</div>
      <StatusBadge status="Pending" size="md" />
      <StatusBadge status="Shipped" size="md" />
      <StatusBadge status="Delivered" size="md" />
    </div>
    <div className="flex gap-4 items-center">
      <div className="text-sm font-medium">Large:</div>
      <StatusBadge status="Pending" size="lg" />
      <StatusBadge status="Shipped" size="lg" />
      <StatusBadge status="Delivered" size="lg" />
    </div>
  </div>
);

DifferentSizes.storyName = 'Different Sizes';
DifferentSizes.parameters = {
  docs: {
    description: {
      story: 'Shows the badge component in different sizes.',
    },
  },
};

// Story showing different variants
export const DifferentVariants = () => (
  <div className="space-y-4">
    <div className="flex gap-4 items-center">
      <div className="text-sm font-medium w-16">Default:</div>
      <StatusBadge status="Pending" variant="default" />
      <StatusBadge status="Shipped" variant="default" />
      <StatusBadge status="Delivered" variant="default" />
    </div>
    <div className="flex gap-4 items-center">
      <div className="text-sm font-medium w-16">Outline:</div>
      <StatusBadge status="Pending" variant="outline" />
      <StatusBadge status="Shipped" variant="outline" />
      <StatusBadge status="Delivered" variant="outline" />
    </div>
    <div className="flex gap-4 items-center">
      <div className="text-sm font-medium w-16">Solid:</div>
      <StatusBadge status="Pending" variant="solid" />
      <StatusBadge status="Shipped" variant="solid" />
      <StatusBadge status="Delivered" variant="solid" />
    </div>
  </div>
);

DifferentVariants.storyName = 'Different Variants';
DifferentVariants.parameters = {
  docs: {
    description: {
      story: 'Shows the badge component in different visual variants.',
    },
  },
};

// Story showing in a table context
export const InTableContext = () => (
  <div className="bg-white rounded-lg shadow">
    <table className="min-w-full">
      <thead className="bg-gray-50">
        <tr>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Order ID
          </th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Customer
          </th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Status
          </th>
        </tr>
      </thead>
      <tbody className="bg-white divide-y divide-gray-200">
        <tr>
          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
            #12345
          </td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
            John Doe
          </td>
          <td className="px-6 py-4 whitespace-nowrap">
            <StatusBadge status="Pending" />
          </td>
        </tr>
        <tr>
          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
            #12346
          </td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
            Jane Smith
          </td>
          <td className="px-6 py-4 whitespace-nowrap">
            <StatusBadge status="Shipped" />
          </td>
        </tr>
        <tr>
          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
            #12347
          </td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
            Bob Johnson
          </td>
          <td className="px-6 py-4 whitespace-nowrap">
            <StatusBadge status="Delivered" />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
);

InTableContext.storyName = 'In Table Context';
InTableContext.parameters = {
  docs: {
    description: {
      story: 'Shows how the status badges look in a table context.',
    },
  },
}; 