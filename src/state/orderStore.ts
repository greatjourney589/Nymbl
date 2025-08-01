import { create } from 'zustand';
import { IOrder } from '../features/orders/orderTypes';

type OrderModalState = {
  isOpen: boolean;
  editingOrder: IOrder | null;
  openModal: () => void;
  editModal: (order: IOrder) => void;
  closeModal: () => void;
};

export const useOrderModalStore = create<OrderModalState>((set) => ({
  isOpen: false,
  editingOrder: null,
  openModal: () => set({ isOpen: true, editingOrder: null }),
  editModal: (order) => set({ isOpen: true, editingOrder: order }),
  closeModal: () => set({ isOpen: false, editingOrder: null }),
}));
