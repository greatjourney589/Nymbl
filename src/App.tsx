import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import SidebarLayout from './layouts/SidebarLayout';

const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const OrdersPage = lazy(() => import('./pages/OrdersPage'));
const CustomersPage = lazy(() => import('./pages/CustomersPage'));

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SidebarLayout />}>
        <Route
          index
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <DashboardPage />
            </Suspense>
          }
        />
        <Route
          path="orders"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <OrdersPage />
            </Suspense>
          }
        />
        <Route
          path="customers"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <CustomersPage />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
} 