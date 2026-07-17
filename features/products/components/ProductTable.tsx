import React from 'react';
import { Product } from '../types';
import DataTable from '../../../components/DataTable';

interface ProductTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
  onToggleActive: (id: string, currentStatus: boolean) => void;
}

export const ProductTable: React.FC<ProductTableProps> = ({
  products,
  onEdit,
  onDelete,
  onToggleActive,
}) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-12 bg-[#121216] border border-[#22222a] rounded-xl text-gray-400 font-semibold">
        No products found in the database.
      </div>
    );
  }

  return (
    <DataTable headers={['Product Name', 'Price', 'Description', 'Status', 'Actions']}>
      {products.map((product) => (
        <tr key={product.id} className="hover:bg-white/5 transition-colors">
          <td className="py-4 px-6 font-semibold text-gray-100">{product.name}</td>
          <td className="py-4 px-6 font-bold text-[#ff003c] font-heading">{product.price}</td>
          <td className="py-4 px-6 max-w-xs truncate text-gray-400">{product.description || 'No description'}</td>
          <td className="py-4 px-6">
            <button
              onClick={() => onToggleActive(product.id, product.isActive)}
              className={`inline-block px-3 py-1 rounded-full text-xs font-bold transition-all duration-300 uppercase ${
                product.isActive
                  ? 'bg-green-500/10 text-green-500 border border-green-500/20 hover:bg-green-500/20'
                  : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 hover:bg-yellow-500/20'
              }`}
            >
              {product.isActive ? 'Active' : 'Draft'}
            </button>
          </td>
          <td className="py-4 px-6 space-x-3 whitespace-nowrap">
            <button
              onClick={() => onEdit(product)}
              className="text-xs bg-blue-600 hover:bg-blue-500 text-white font-bold px-3 py-1.5 rounded-lg transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(product.id)}
              className="text-xs bg-[#ff003c] hover:bg-[#cc0030] text-white font-bold px-3 py-1.5 rounded-lg transition-colors"
            >
              Delete
            </button>
          </td>
        </tr>
      ))}
    </DataTable>
  );
};
export default ProductTable;
