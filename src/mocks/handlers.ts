import { rest } from 'msw';
import { orders } from './data/ordersData';
import { customers } from './data/customersData';
import { IOrder } from '../features/orders/orderTypes';
import { ICustomer } from '../features/customers/customerTypes';

let ordersDb: IOrder[] = [...orders];
let customersDb: ICustomer[] = [...customers];

export const handlers = [
  // Orders
  rest.get('/api/orders', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(ordersDb));
  }),
  rest.post('/api/orders', async (req, res, ctx) => {
    const data = await req.json();
    if (!data.customer)
      return res(ctx.status(400), ctx.json({ error: 'Customer required' }));
    const newOrder: IOrder = { id: String(Date.now()), ...data };
    ordersDb.push(newOrder);
    return res(ctx.status(201), ctx.json(newOrder));
  }),
  rest.put('/api/orders/:id', async (req, res, ctx) => {
    const { id } = req.params;
    const data = await req.json();
    const idx = ordersDb.findIndex((o) => o.id === id);
    if (idx === -1)
      return res(ctx.status(404), ctx.json({ error: 'Order not found' }));
    ordersDb[idx] = { ...ordersDb[idx], ...data };
    return res(ctx.status(200), ctx.json(ordersDb[idx]));
  }),
  rest.delete('/api/orders/:id', (req, res, ctx) => {
    const { id } = req.params;
    ordersDb = ordersDb.filter((o) => o.id !== id);
    return res(ctx.status(204));
  }),
  // Customers
  rest.get('/api/customers', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(customersDb));
  }),
  rest.post('/api/customers', async (req, res, ctx) => {
    const data = await req.json();
    if (!data.name || !data.email)
      return res(
        ctx.status(400),
        ctx.json({ error: 'Name and email required' }),
      );
    const newCustomer: ICustomer = { id: String(Date.now()), ...data };
    customersDb.push(newCustomer);
    return res(ctx.status(201), ctx.json(newCustomer));
  }),
  rest.put('/api/customers/:id', async (req, res, ctx) => {
    const { id } = req.params;
    const data = await req.json();
    const idx = customersDb.findIndex((c) => c.id === id);
    if (idx === -1)
      return res(ctx.status(404), ctx.json({ error: 'Customer not found' }));
    customersDb[idx] = { ...customersDb[idx], ...data };
    return res(ctx.status(200), ctx.json(customersDb[idx]));
  }),
  rest.delete('/api/customers/:id', (req, res, ctx) => {
    const { id } = req.params;
    customersDb = customersDb.filter((c) => c.id !== id);
    return res(ctx.status(204));
  }),
];
