import { useState, useEffect } from 'react';
import { useOrderModalStore } from '../../state/orderStore';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createOrder, updateOrder } from '../../api/orders';
import { OrderStatus } from './orderTypes';

const statusOptions = ['Pending', 'Shipped', 'Delivered'];

export default function OrderModal() {
  const queryClient = useQueryClient();
  const { isOpen, closeModal, editingOrder } = useOrderModalStore();
  const [customer, setCustomer] = useState('');
  const [status, setStatus] = useState('Pending');
  const [error, setError] = useState('');   
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (editingOrder) {
      setCustomer(editingOrder.customer);
      setStatus(editingOrder.status);
    } else {
      setCustomer('');
      setStatus('Pending');
    }
    setError('');
    setSuccess('');
  }, [editingOrder, isOpen]);

  const createMutation = useMutation(createOrder, {
    onSuccess: () => {
      queryClient.invalidateQueries(['orders']);
      setSuccess('Order created successfully!');
      setTimeout(() => {
        closeModal();
      }, 1000);
    },
    onError: () => setError('Failed to create order.'),
  });

  const updateMutation = useMutation(updateOrder, {
    onSuccess: () => {
      queryClient.invalidateQueries(['orders']);
      setSuccess('Order updated successfully!');
      setTimeout(() => {
        closeModal();
      }, 1000);
    },
    onError: () => setError('Failed to update order.'),
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.trim()) {
      setError('Customer is required.');
      return;
    }
    setError('');
    if (editingOrder) {
      updateMutation.mutate({ ...editingOrder, customer, status: status as OrderStatus });
    } else {
      createMutation.mutate({ customer, status: status as OrderStatus });
    }
  };

  const isLoading = createMutation.isLoading || updateMutation.isLoading;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white rounded shadow-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">{editingOrder ? 'Edit Order' : 'Add Order'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Customer</label>
            <input
              className="w-full border rounded px-3 py-2"
              value={customer}
              onChange={e => setCustomer(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Status</label>
            <select
              className="w-full border rounded px-3 py-2"
              value={status}
              onChange={e => setStatus(e.target.value)}
            >
              {statusOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
          {error && <div className="text-red-600 text-sm">{error}</div>}
          {success && <div className="text-green-600 text-sm">{success}</div>}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
              onClick={closeModal}
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-2"
              disabled={isLoading}
            >
              {editingOrder ? 'Update' : 'Create'}
              {isLoading && <span className="ml-2 animate-spin">⏳</span>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
} 