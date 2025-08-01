import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { fetchCustomers, deleteCustomer } from '../../api/customers';
import { useCustomerModalStore } from '../../state/customerStore';
import CustomerModal from './CustomerModal';
import { ICustomer } from './customerTypes';
import { ICellRendererParams, ColDef } from 'ag-grid-community';

export default function CustomerGrid() {
  const queryClient = useQueryClient();
  const { data: customers = [], isLoading } = useQuery(['customers'], fetchCustomers);
  const deleteMutation = useMutation(deleteCustomer, {
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['customers'] }),
  });
  const { openModal, editModal } = useCustomerModalStore();

  const columnDefs: ColDef<ICustomer>[] = [
    { field: 'id', headerName: 'ID', sortable: true, filter: true },
    { field: 'name', headerName: 'Name', sortable: true, filter: true },
    { field: 'email', headerName: 'Email', sortable: true, filter: true },
    {
      headerName: 'Actions',
      cellRenderer: (params: ICellRendererParams<ICustomer>) => (
        <div className="flex gap-2">
          <button
            className="text-blue-600 hover:underline"
            onClick={() => {
              if (params.data) {
                editModal(params.data);
              }
            }}
          >
            Edit
          </button>
          <button
            className="text-red-600 hover:underline"
            onClick={() => {
              if (params.data) {
                deleteMutation.mutate(params.data.id);
              }
            }}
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
          Add Customer
        </button>
      </div>
      {isLoading ? (
        <div className="flex justify-center items-center h-40">Loading...</div>
      ) : (
        <div className="ag-theme-alpine" style={{ height: 400, width: '100%' }}>
          <AgGridReact
            rowData={customers}
            columnDefs={columnDefs}
            pagination={true}
          />
        </div>
      )}
      <CustomerModal />
    </div>
  );
} 