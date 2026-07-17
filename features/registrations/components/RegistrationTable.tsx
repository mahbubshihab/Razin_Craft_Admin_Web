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
                className="text-xs bg-[#ff003c] hover:bg-[#cc0030] text-white font-bold px-3 py-1.5 rounded-lg transition-colors"
              >
                Delete
              </button>
            </td>
          </tr>
        );
      })}
    </DataTable>
  );
};
export default RegistrationTable;
