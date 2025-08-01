# STYLE_GUIDE.md

## Folder Structure

- `src/features/` — Feature modules (orders, customers, dashboard)
- `src/api/` — API contracts and fetchers
- `src/mocks/` — Mock data and MSW handlers
- `src/state/` — Zustand stores
- `src/layouts/` — Layout components (sidebar)
- `src/pages/` — Route components
- `src/components/` — Shared UI components
- `src/stories/` — Storybook stories
- `src/utils/` — Utility functions

## Naming Conventions
- **Components:** `PascalCase` (e.g., `OrderGrid.tsx`)
- **Hooks:** `camelCase` with `use` prefix (e.g., `useOrderModalStore.ts`)
- **Types/Interfaces:** `IPrefix` or `TypeName` (e.g., `IOrder`, `OrderStatus`)
- **Files/Folders:** `kebab-case` or `camelCase` for utilities

## Coding Standards
- **TypeScript:**
  - Always use strict types, no `any`.
  - Use discriminated unions for enums (e.g., `OrderStatus`).
  - All API contracts and state must be typed.
- **React:**
  - Use function components and hooks.
  - Use React Query for async data and caching.
  - Use Zustand for local state (modals, UI state).
- **Tailwind CSS:**
  - Use utility classes for layout and spacing.
  - Use semantic HTML and accessibility best practices.
- **Testing:**
  - Use Jest and React Testing Library for unit tests.
  - Mock API responses in tests.
- **Storybook:**
  - Place stories in `src/stories/`.
  - Each key component should have at least one story.

## Example: Component Layout
```tsx
// src/features/orders/OrderGrid.tsx
import { AgGridReact } from 'ag-grid-react';
import { useQuery } from '@tanstack/react-query';
import { fetchOrders } from '../../api/orders';

export default function OrderGrid() {
  const { data: orders = [] } = useQuery(['orders'], fetchOrders);
  // ...
}
```

## Example: Zustand Store
```ts
// src/state/orderStore.ts
import { create } from 'zustand';
import { IOrder } from '../features/orders/orderTypes';

export const useOrderModalStore = create<OrderModalState>((set) => ({
  isOpen: false,
  editingOrder: null,
  openModal: () => set({ isOpen: true }),
  closeModal: () => set({ isOpen: false }),
  setEditingOrder: (order) => set({ isOpen: true, editingOrder: order }),
}));
```

## Example: Utility Function
```ts
// src/utils/validation.ts
export function isEmail(email: string): boolean {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
}
```

## Example: Storybook Story
```tsx
// src/stories/OrderModal.stories.tsx
import OrderModal from '../features/orders/OrderModal';
export default { title: 'OrderModal', component: OrderModal };
export const Default = () => <OrderModal />;
``` 