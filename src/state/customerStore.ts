import { create } from 'zustand';
import { ICustomer } from '../features/customers/customerTypes';

type CustomerModalState = {
  isOpen: boolean;
  editingCustomer: ICustomer | null;
  openModal: () => void;
  editModal: (customer: ICustomer) => void;
  closeModal: () => void;
};

export const useCustomerModalStore = create<CustomerModalState>((set) => ({
  isOpen: false,
  editingCustomer: null,
  openModal: () => set({ isOpen: true, editingCustomer: null }),
  editModal: (customer) => set({ isOpen: true, editingCustomer: customer }),
  closeModal: () => set({ isOpen: false, editingCustomer: null }),
}));
