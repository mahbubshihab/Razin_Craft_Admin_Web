import React from 'react';

interface RegistrationFilterProps {
  events: string[];
  selectedEvent: string;
  onEventChange: (event: string) => void;
}

export const RegistrationFilter: React.FC<RegistrationFilterProps> = ({
  events,
  selectedEvent,
  onEventChange,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 bg-[#121216] border border-[#22222a] p-4 rounded-xl">
      <span className="text-gray-400 text-sm font-semibold">ইভেন্ট অনুযায়ী ফিল্টার করুন:</span>
      <select
        value={selectedEvent}
        onChange={(e) => onEventChange(e.target.value)}
        className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2 rounded-lg outline-none text-sm cursor-pointer min-w-[200px]"
      >
        <option value="">সকল ইভেন্ট (All Events)</option>
        {events.map((event, idx) => (
          <option key={idx} value={event}>
            {event}
          </option>
        ))}
      </select>
    </div>
  );
};
export default RegistrationFilter;
