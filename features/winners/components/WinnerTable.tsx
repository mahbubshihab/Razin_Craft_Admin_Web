import React from 'react';
import { Winner } from '../types';
import DataTable from '../../../components/DataTable';

interface WinnerTableProps {
  winners: Winner[];
  onEdit: (winner: Winner) => void;
  onDelete: (id: string) => void;
}

export const WinnerTable: React.FC<WinnerTableProps> = ({ winners, onEdit, onDelete }) => {
  if (winners.length === 0) {
    return (
      <div className="text-center py-12 bg-[#121216] border border-[#22222a] rounded-xl text-gray-400 font-semibold">
        কোনো বিজয়ীদের তালিকা পাওয়া যায়নি।
      </div>
    );
  }

  return (
    <DataTable headers={['বিজয়ীর নাম', 'ইভেন্ট নাম', 'পুরস্কার', 'ঘোষণার তারিখ', 'অ্যাকশন']}>
      {winners.map((winner) => (
        <tr key={winner.id} className="hover:bg-white/5 transition-colors">
          <td className="py-4 px-6 font-semibold text-gray-100">{winner.name}</td>
          <td className="py-4 px-6 text-gray-400">{winner.eventName}</td>
          <td className="py-4 px-6"><span className="text-green-400 font-bold">{winner.prize}</span></td>
          <td className="py-4 px-6 font-mono text-xs">{winner.announcedAt}</td>
          <td className="py-4 px-6 space-x-3 whitespace-nowrap">
            <button
              onClick={() => onEdit(winner)}
              className="text-xs bg-blue-600 hover:bg-blue-500 text-white font-bold px-3 py-1.5 rounded-lg transition-colors"
            >
              সংশোধন
            </button>
            <button
              onClick={() => onDelete(winner.id)}
              className="text-xs bg-[#ff003c] hover:bg-[#cc0030] text-white font-bold px-3 py-1.5 rounded-lg transition-colors"
            >
              ডিলিট
            </button>
          </td>
        </tr>
      ))}
    </DataTable>
  );
};
export default WinnerTable;
