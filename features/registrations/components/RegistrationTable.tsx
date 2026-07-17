import React from 'react';
import { Registration } from '../types';
import DataTable from '../../../components/DataTable';

interface RegistrationTableProps {
  registrations: Registration[];
  onDelete: (id: string) => void;
}

export const RegistrationTable: React.FC<RegistrationTableProps> = ({
  registrations,
  onDelete,
}) => {
  if (registrations.length === 0) {
    return (
      <div className="text-center py-12 bg-[#121216] border border-[#22222a] rounded-xl text-gray-400 font-semibold">
        No registrations found.
      </div>
    );
  }

  return (
    <>
      {/* Table view for Desktop / Tablet viewports */}
      <div className="hidden md:block">
        <DataTable
          headers={[
            'Name & Age',
            'Email & Mobile',
            'Parents Info',
            'Parents Professions',
            'Event Name',
            'Location',
            'Submitted At',
            'Action',
          ]}
        >
          {registrations.map((reg) => {
            const dateStr = reg.submittedAt?.toDate
              ? reg.submittedAt.toDate().toLocaleString('en-US')
              : 'N/A';

            return (
              <tr key={reg.id} className="hover:bg-white/5 transition-colors">
                <td className="py-4 px-6">
                  <div className="font-semibold text-gray-100">{reg.fullName}</div>
                  <div className="text-xs text-gray-500">Age: {reg.age} yrs</div>
                </td>
                <td className="py-4 px-6">
                  <div className="text-gray-200">{reg.email}</div>
                  <div className="text-xs text-gray-500">{reg.mobileNumber}</div>
                </td>
                <td className="py-4 px-6">
                  <div className="text-xs">Father: {reg.fathersName}</div>
                  <div className="text-xs text-gray-500">Mother: {reg.mothersName}</div>
                </td>
                <td className="py-4 px-6">
                  <div className="text-xs">Father: {reg.fathersProfession || 'N/A'}</div>
                  <div className="text-xs text-gray-500">Mother: {reg.mothersProfession || 'N/A'}</div>
                </td>
                <td className="py-4 px-6">
                  <span className="inline-block px-2 py-0.5 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 rounded-full text-xs font-bold font-heading uppercase">
                    {reg.eventName}
                  </span>
                </td>
                <td className="py-4 px-6 text-gray-400 max-w-xs truncate">{reg.location}</td>
                <td className="py-4 px-6 font-mono text-xs whitespace-nowrap">{dateStr}</td>
                <td className="py-4 px-6">
                  <button
                    onClick={() => onDelete(reg.id)}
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

      {/* Grid Card view for Mobile viewports - 100% horizontal responsiveness */}
      <div className="block md:hidden space-y-4">
        {registrations.map((reg) => {
          const dateStr = reg.submittedAt?.toDate
            ? reg.submittedAt.toDate().toLocaleString('en-US')
            : 'N/A';

          return (
            <div 
              key={reg.id} 
              className="bg-[#121216]/90 border border-[#22222a] rounded-xl p-5 space-y-4 shadow-xl"
            >
              {/* Header Title Section */}
              <div className="flex justify-between items-start border-b border-[#22222a]/50 pb-3 gap-2">
                <div className="min-w-0 flex-1">
                  <h4 className="text-white font-extrabold text-sm sm:text-base truncate font-heading">
                    {reg.fullName}
                  </h4>
                  <div className="text-[10px] sm:text-xs text-[#ff003c] font-black uppercase tracking-wider mt-0.5">
                    Age: {reg.age} Years
                  </div>
                </div>
                <span className="flex-shrink-0 inline-block px-2.5 py-0.5 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 rounded-full text-[10px] font-bold font-heading uppercase">
                  {reg.eventName}
                </span>
              </div>

              {/* Grid content blocks */}
              <div className="grid grid-cols-1 gap-3.5 text-xs text-gray-400 font-sans">
                {/* Contact Block */}
                <div className="space-y-1 bg-black/30 border border-[#22222a]/40 p-2.5 rounded-lg">
                  <div className="font-bold text-[9px] uppercase tracking-wider text-gray-500">Contact Details</div>
                  <div className="text-gray-200 font-medium truncate">Email: {reg.email}</div>
                  <div className="text-gray-300 font-medium">Mobile: {reg.mobileNumber}</div>
                </div>

                {/* Parents Block */}
                <div className="space-y-1.5 bg-black/30 border border-[#22222a]/40 p-2.5 rounded-lg">
                  <div className="font-bold text-[9px] uppercase tracking-wider text-gray-500">Family Information</div>
                  <div className="text-gray-200">
                    <span className="text-gray-400">Father:</span> {reg.fathersName}{' '}
                    <span className="text-gray-500 text-[10px]">({reg.fathersProfession || 'N/A'})</span>
                  </div>
                  <div className="text-gray-200">
                    <span className="text-gray-400">Mother:</span> {reg.mothersName}{' '}
                    <span className="text-gray-500 text-[10px]">({reg.mothersProfession || 'N/A'})</span>
                  </div>
                </div>

                {/* Meta details */}
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1.5 text-[10px] text-gray-500 font-semibold px-1">
                  <div>Location: <span className="text-gray-400">{reg.location}</span></div>
                  <div>Submitted: <span className="text-gray-400 font-mono">{dateStr}</span></div>
                </div>
              </div>

              {/* Action trigger row */}
              <div className="flex justify-end pt-3 border-t border-[#22222a]/40">
                <button
                  onClick={() => onDelete(reg.id)}
                  className="w-full sm:w-auto text-center text-xs bg-[#ff003c] hover:bg-[#cc0030] text-white font-bold px-5 py-2 rounded-lg transition-colors cursor-pointer"
                >
                  Delete Applicant
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default RegistrationTable;
