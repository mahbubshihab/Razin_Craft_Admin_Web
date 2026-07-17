import React from 'react';
import { Video } from '../types';
import DataTable from '../../../components/DataTable';

interface VideoTableProps {
  videos: Video[];
  onEdit: (video: Video) => void;
  onDelete: (id: string) => void;
}

export const VideoTable: React.FC<VideoTableProps> = ({ videos, onEdit, onDelete }) => {
  if (videos.length === 0) {
    return (
      <div className="text-center py-12 bg-[#121216] border border-[#22222a] rounded-xl text-gray-400 font-semibold">
        কোনো ভিডিও ডাটাবেসে পাওয়া যায়নি।
      </div>
    );
  }

  return (
    <DataTable headers={['ভিডিও টাইটেল', 'ভিডিও টাইপ', 'পপুলার সেকশন', 'ইউটিউব লিঙ্ক', 'অ্যাকশন']}>
      {videos.map((video) => (
        <tr key={video.id} className="hover:bg-white/5 transition-colors">
          <td className="py-4 px-6 font-semibold text-gray-100">{video.title}</td>
          <td className="py-4 px-6">
            <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold font-heading uppercase ${
              video.type === 'long' ? 'bg-red-500/10 text-red-500' : 'bg-green-500/10 text-green-500'
            }`}>
              {video.type === 'long' ? 'LONG' : 'SHORT'}
            </span>
          </td>
          <td className="py-4 px-6">
            <span className={`text-xs font-semibold ${video.isPopular ? 'text-green-400' : 'text-gray-500'}`}>
              {video.isPopular ? 'হ্যাঁ' : 'না'}
            </span>
          </td>
          <td className="py-4 px-6">
            <a
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition-colors text-xs font-mono break-all"
            >
              {video.url}
            </a>
          </td>
          <td className="py-4 px-6 space-x-3 whitespace-nowrap">
            <button
              onClick={() => onEdit(video)}
              className="text-xs bg-blue-600 hover:bg-blue-500 text-white font-bold px-3 py-1.5 rounded-lg transition-colors"
            >
              সংশোধন
            </button>
            <button
              onClick={() => onDelete(video.id)}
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
export default VideoTable;
