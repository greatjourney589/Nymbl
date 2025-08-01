import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { fetchOrders, deleteOrder } from '../../api/orders';
import { useOrderModalStore } from '../../state/orderStore';
import OrderModal from './OrderModal';
import { IOrder } from './orderTypes';
import { ICellRendererParams } from 'ag-grid-community';

export default function OrderGrid() {
  const queryClient = useQueryClient();
  const { data: orders = [], isLoading } = useQuery(['orders'], fetchOrders);
  const deleteMutation = useMutation(deleteOrder, {
    onSuccess: () => queryClient.invalidateQueries(['orders']),
  });
  const { openModal, editModal } = useOrderModalStore();

  const columnDefs = [
    { field: 'id', headerName: 'ID', sortable: true, filter: true },
    { field: 'customer', headerName: 'Customer', sortable: true, filter: true },
    { field: 'status', headerName: 'Status', sortable: true, filter: true },
    {
      headerName: 'Actions',
      cellRenderer: (params: ICellRendererParams<IOrder>) => (
        <div className="flex gap-2">
          <button
            className="text-blue-600 hover:underline"
            onClick={() => editModal(params.data)}
          >
            Edit
          </button>
          <button
            className="text-red-600 hover:underline"
            onClick={() => deleteMutation.mutate(params.data.id)}
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={() => openModal()}
        >
          Add Order
        </button>
      </div>
      {isLoading ? (
        <div className="flex justify-center items-center h-40">Loading...</div>
      ) : (
        <div className="ag-theme-alpine" style={{ height: 400, width: '100%' }}>
          <AgGridReact
            rowData={orders}
            columnDefs={columnDefs}
            pagination={true}
          />
        </div>
      )}
      <OrderModal />
    </div>
  );
} 