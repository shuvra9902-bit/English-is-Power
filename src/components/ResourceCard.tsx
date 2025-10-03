import { Download, Eye, Trash2, FileText } from 'lucide-react';

interface ResourceCardProps {
  resource: {
    id: number;
    title: string;
    category?: string;
    fileName: string;
    fileSize: string;
    uploadDate: string;
    description?: string;
    fileContent?: string;
  };
  showCategory?: boolean;
  showDelete?: boolean;
  onDownload: (id: number) => void;
  onPreview: (id: number) => void;
  onDelete?: (id: number) => void;
}

export function ResourceCard({
  resource,
  showCategory = false,
  showDelete = false,
  onDownload,
  onPreview,
  onDelete,
}: ResourceCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div className="text-cyan-600 text-5xl mb-4">
        <FileText size={48} />
      </div>

      <h3 className="text-lg font-bold text-[#3d5a80] mb-2">{resource.title}</h3>

      {showCategory && resource.category && (
        <div className="bg-cyan-600 text-white px-3 py-1 rounded inline-block text-xs font-bold mb-3 uppercase">
          {resource.category.replace(/-/g, ' ')}
        </div>
      )}

      <div className="text-sm text-gray-600 mb-4 space-y-1">
        <div>📅 {resource.uploadDate}</div>
        <div>📦 {resource.fileSize}</div>
        <div>📁 {resource.fileName}</div>
      </div>

      {resource.description && (
        <p className="text-sm text-gray-600 mb-4 line-clamp-3">{resource.description}</p>
      )}

      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => onDownload(resource.id)}
          className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded transition-colors text-sm"
        >
          <Download size={16} />
          Download
        </button>
        <button
          onClick={() => onPreview(resource.id)}
          className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded transition-colors text-sm"
        >
          <Eye size={16} />
          Preview
        </button>
        {showDelete && onDelete && (
          <button
            onClick={() => onDelete(resource.id)}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded transition-colors text-sm"
          >
            <Trash2 size={16} />
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
