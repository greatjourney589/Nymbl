import { IOrder } from '../../features/orders/orderTypes';

export const orders: IOrder[] = [
  { id: '1', customer: 'Alice', status: 'Pending' },
  { id: '2', customer: 'Bob', status: 'Shipped' },
  { id: '3', customer: 'Charlie', status: 'Delivered' },
]; 