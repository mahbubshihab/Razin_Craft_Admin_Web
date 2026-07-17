import React from 'react';

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-[#16161c] border border-[#22222a] w-full max-w-md rounded-xl p-6 shadow-2xl animate-fade-in space-y-6">
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-gray-100">{title}</h3>
          <p className="text-gray-400 text-sm leading-relaxed">{message}</p>
        </div>
        <div className="flex justify-end space-x-4">
          <button
            onClick={onCancel}
            className="bg-[#22222a] hover:bg-gray-800 text-gray-300 font-semibold px-5 py-2.5 rounded-lg text-sm transition-all"
          >
            বাতিল করুন
          </button>
          <button
            onClick={onConfirm}
            className="bg-[#ff003c] hover:bg-[#cc0030] text-white font-bold px-5 py-2.5 rounded-lg text-sm transition-all"
          >
            হ্যাঁ, নিশ্চিত
          </button>
        </div>
      </div>
    </div>
  );
};
export default ConfirmModal;
