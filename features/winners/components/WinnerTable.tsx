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
        No winners found.
      </div>
    );
  }

  return (
    <>
      {/* Table view for Desktop / Tablet viewports */}
      <div className="hidden md:block">
        <DataTable headers={['Winner Name', 'Event Name', 'Prize Won', 'Announced Date', 'Actions']}>
          {winners.map((winner) => (
            <tr key={winner.id} className="hover:bg-white/5 transition-colors">
              <td className="py-4 px-6 font-semibold text-gray-100">{winner.name}</td>
              <td className="py-4 px-6 text-gray-400">{winner.eventName}</td>
              <td className="py-4 px-6"><span className="text-green-400 font-bold">{winner.prize}</span></td>
              <td className="py-4 px-6 font-mono text-xs">{winner.announcedAt}</td>
              <td className="py-4 px-6 space-x-3 whitespace-nowrap">
                <button
                  onClick={() => onEdit(winner)}
                  className="text-xs bg-blue-600 hover:bg-blue-500 text-white font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(winner.id)}
                  className="text-xs bg-[#ff003c] hover:bg-[#cc0030] text-white font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </DataTable>
      </div>

      {/* Grid Card view for Mobile viewports - 100% horizontal responsiveness */}
      <div className="block md:hidden space-y-4">
        {winners.map((winner) => (
          <div 
            key={winner.id} 
            className="bg-[#121216]/90 border border-[#22222a] rounded-xl p-5 space-y-4 shadow-xl"
          >
            {/* Header info */}
            <div className="flex justify-between items-start border-b border-[#22222a]/50 pb-3 gap-2">
              <div className="min-w-0 flex-1">
                <h4 className="text-white font-extrabold text-sm sm:text-base truncate font-heading">
                  {winner.name}
                </h4>
                <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-0.5">
                  Announced: <span className="text-gray-400 font-mono">{winner.announcedAt}</span>
                </div>
              </div>
              <span className="flex-shrink-0 inline-block px-3 py-0.5 bg-[#ff003c]/10 text-[#ff003c] border border-[#ff003c]/20 rounded-full text-[10px] font-bold font-heading uppercase">
                Winner
              </span>
            </div>

            {/* Winner details grid */}
            <div className="grid grid-cols-2 gap-3 text-xs font-sans">
              <div className="bg-black/30 border border-[#22222a]/40 p-2.5 rounded-lg">
                <div className="text-[9px] uppercase tracking-wider text-gray-500 font-extrabold">Event Name</div>
                <div className="text-gray-200 font-semibold mt-1 truncate">{winner.eventName}</div>
              </div>
              <div className="bg-black/30 border border-[#22222a]/40 p-2.5 rounded-lg">
                <div className="text-[9px] uppercase tracking-wider text-gray-500 font-extrabold">Prize Won</div>
                <div className="text-green-400 font-black text-sm mt-0.5">{winner.prize}</div>
              </div>
            </div>

            {/* Actions button row */}
            <div className="flex justify-end space-x-2 pt-3 border-t border-[#22222a]/40">
              <button
                onClick={() => onEdit(winner)}
                className="flex-1 text-center text-xs bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 rounded-lg transition-colors cursor-pointer"
              >
                Edit Details
              </button>
              <button
                onClick={() => onDelete(winner.id)}
                className="flex-1 text-center text-xs bg-[#ff003c] hover:bg-[#cc0030] text-white font-bold py-2 rounded-lg transition-colors cursor-pointer"
              >
                Delete Winner
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default WinnerTable;
