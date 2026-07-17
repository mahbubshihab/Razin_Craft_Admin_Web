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
      <div className="text-center py-12 bg-[#121216] border border-[#22222a] rounded-xl text-gray-400 font-semibold font-sans">
        No products found in the database.
      </div>
    );
  }

  return (
    <>
      {/* Table view for Desktop / Tablet viewports */}
      <div className="hidden md:block">
        <DataTable headers={['Product Name', 'Price', 'Description', 'Status', 'Actions']}>
          {products.map((product) => {
            const activePrice = product.sellPrice || product.price;
            const originalPrice = product.regularPrice;
            const hasDiscount = originalPrice && originalPrice !== activePrice;

            return (
              <tr key={product.id} className="hover:bg-white/5 transition-colors">
                <td className="py-4 px-6 font-semibold text-gray-100 flex items-center space-x-3">
                  {product.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img 
                      src={product.imageUrl} 
                      alt={product.name} 
                      className="w-10 h-10 rounded-lg object-cover bg-gray-800 border border-[#22222a] flex-shrink-0"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-lg bg-[#ff003c]/10 border border-[#ff003c]/20 flex items-center justify-center text-[#ff003c] font-black text-xs flex-shrink-0">
                      🎮
                    </div>
                  )}
                  <span>{product.name}</span>
                </td>
                <td className="py-4 px-6 font-bold text-[#ff003c] font-heading">
                  <span>{activePrice}</span>
                  {hasDiscount && (
                    <span className="text-gray-500 line-through text-xs font-normal ml-2">
                      {originalPrice}
                    </span>
                  )}
                </td>
                <td className="py-4 px-6 max-w-xs truncate text-gray-400 font-sans">{product.description || 'No description'}</td>
                <td className="py-4 px-6">
                  <button
                    onClick={() => onToggleActive(product.id, product.isActive)}
                    className={`inline-block px-3 py-1 rounded-full text-xs font-bold transition-all duration-300 uppercase cursor-pointer ${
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
                    className="text-xs bg-blue-600 hover:bg-blue-500 text-white font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(product.id)}
                    className="text-xs bg-[#ff003c] hover:bg-[#cc0030] text-white font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </DataTable>
      </div>

      {/* Grid Card view for Mobile viewports */}
      <div className="block md:hidden space-y-4">
        {products.map((product) => {
          const activePrice = product.sellPrice || product.price;
          const originalPrice = product.regularPrice;
          const hasDiscount = originalPrice && originalPrice !== activePrice;

          return (
            <div key={product.id} className="bg-[#121216] border border-[#22222a] rounded-xl p-4 space-y-3">
              <div className="flex items-center space-x-3">
                {product.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img 
                    src={product.imageUrl} 
                    alt={product.name} 
                    className="w-12 h-12 rounded-lg object-cover bg-gray-800 border border-[#22222a] flex-shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-lg bg-[#ff003c]/10 border border-[#ff003c]/20 flex items-center justify-center text-[#ff003c] font-black text-sm flex-shrink-0">
                    🎮
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h4 className="text-gray-100 font-bold text-sm truncate font-heading">{product.name}</h4>
                  <div className="text-[#ff003c] font-bold text-sm font-heading mt-0.5">
                    <span>{activePrice}</span>
                    {hasDiscount && (
                      <span className="text-gray-500 line-through text-xxs font-normal ml-1.5">
                        {originalPrice}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <button
                    onClick={() => onToggleActive(product.id, product.isActive)}
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-all duration-300 uppercase cursor-pointer ${
                      product.isActive
                        ? 'bg-green-500/10 text-green-500 border border-green-500/20'
                        : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                    }`}
                  >
                    {product.isActive ? 'Active' : 'Draft'}
                  </button>
                </div>
              </div>

              {product.description && (
                <p className="text-gray-400 text-xs line-clamp-2 bg-[#08080a] p-2 rounded-lg border border-[#22222a]/50 font-sans">
                  {product.description}
                </p>
              )}

              <div className="flex justify-end space-x-2 pt-2 border-t border-[#22222a]/40">
                <button
                  onClick={() => onEdit(product)}
                  className="text-xs bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(product.id)}
                  className="text-xs bg-[#ff003c] hover:bg-[#cc0030] text-white font-bold px-4 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default ProductTable;
