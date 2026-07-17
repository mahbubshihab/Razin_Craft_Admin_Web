import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-4 border-[#22222a]"></div>
        <div className="absolute inset-0 rounded-full border-4 border-t-[#ff003c] animate-spin"></div>
      </div>
      <p className="mt-4 text-gray-500 font-semibold tracking-wider text-sm">লোডিং হচ্ছে...</p>
    </div>
  );
};
export default LoadingSpinner;
