import { useState, useEffect } from 'react';
import { useCustomerModalStore } from '../../state/customerStore';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createCustomer, updateCustomer } from '../../api/customers';
import { ICustomer } from './customerTypes';

export default function CustomerModal() {
  const queryClient = useQueryClient();
  const { isOpen, closeModal, editingCustomer } = useCustomerModalStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (editingCustomer) {
      setName(editingCustomer.name);
      setEmail(editingCustomer.email);
    } else {
      setName('');
      setEmail('');
    }
    setError('');
    setSuccess('');
  }, [editingCustomer, isOpen]);

  const createMutation = useMutation((data: Omit<ICustomer, 'id'>) => createCustomer(data), {
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      setSuccess('Customer created successfully!');
      setTimeout(() => {
        closeModal();
      }, 1000);
    },
    onError: () => setError('Failed to create customer.'),
  });

  const updateMutation = useMutation((data: ICustomer) => updateCustomer(data), {
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      setSuccess('Customer updated successfully!');
      setTimeout(() => {
        closeModal();
      }, 1000);
    },
    onError: () => setError('Failed to update customer.'),
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Name is required.');
      return;
    }
    if (!email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError('Valid email is required.');
      return;
    }
    setError('');
    if (editingCustomer) {
      updateMutation.mutate({ ...editingCustomer, name, email });
    } else {
      createMutation.mutate({ name, email });
    }
  };

  const isLoading = createMutation.status === 'loading' || updateMutation.status === 'loading';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white rounded shadow-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">{editingCustomer ? 'Edit Customer' : 'Add Customer'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Name</label>
            <input
              className="w-full border rounded px-3 py-2"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              className="w-full border rounded px-3 py-2"
              value={email}
              onChange={e => setEmail(e.target.value)}
              type="email"
              required
            />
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
              {editingCustomer ? 'Update' : 'Create'}
              {isLoading && <span className="ml-2 animate-spin">⏳</span>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
} 