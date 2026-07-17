import React from 'react';

interface DataTableProps {
  headers: string[];
  children: React.ReactNode;
}

export const DataTable: React.FC<DataTableProps> = ({ headers, children }) => {
  return (
    <div className="w-full overflow-x-auto border border-[#22222a] bg-[#121216] rounded-xl">
      <table className="w-full border-collapse text-left text-sm text-gray-300">
        <thead className="bg-[#161622] border-b border-[#22222a] text-xs font-semibold text-gray-400 uppercase tracking-wider">
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="py-4 px-6">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#22222a]">{children}</tbody>
      </table>
    </div>
  );
};
export default DataTable;
