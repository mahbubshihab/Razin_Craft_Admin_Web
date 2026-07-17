import React from 'react';
import { Video } from '../types';
import DataTable from '../../../components/DataTable';

interface VideoTableProps {
  videos: Video[];
  onEdit: (video: Video) => void;
  onDelete: (id: string) => void;
}

export const VideoTable: React.FC<VideoTableProps> = ({ videos, onDelete }) => {
  if (videos.length === 0) {
    return (
      <div className="text-center py-12 bg-[#121216] border border-[#22222a] rounded-xl text-gray-400 font-semibold">
        No videos found. Use the sync button above to import your uploads.
      </div>
    );
  }

  return (
    <DataTable headers={['Video Title', 'Type', 'YouTube URL', 'Action']}>
      {videos.map((video) => (
        <tr key={video.id} className="hover:bg-white/5 transition-colors">
          <td className="py-4 px-6 font-semibold text-gray-100 max-w-md truncate">{video.title}</td>
          <td className="py-4 px-6">
            <span className={`inline-block px-2.5 py-0.5 border rounded-full text-xs font-bold font-heading uppercase tracking-wide ${
              video.type === 'short' 
                ? 'bg-red-500/10 text-red-500 border-red-500/20' 
                : 'bg-blue-500/10 text-blue-500 border-blue-500/20'
            }`}>
              {video.type}
            </span>
          </td>
          <td className="py-4 px-6 font-mono text-xs">
            <a 
              href={video.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#ff003c] hover:underline"
            >
              Open Link
            </a>
          </td>
          <td className="py-4 px-6">
            <button
              onClick={() => onDelete(video.id)}
              className="text-xs bg-[#ff003c] hover:bg-[#cc0030] text-white font-bold px-3 py-1.5 rounded-lg transition-colors"
            >
              Delete
            </button>
          </td>
        </tr>
      ))}
    </DataTable>
  );
};
export default VideoTable;
