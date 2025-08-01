export type OrderStatus = 'Pending' | 'Shipped' | 'Delivered';

export interface IOrder {
  id: string;
  customer: string;
  status: OrderStatus;
} 