import { X, Download } from 'lucide-react';
import { useEffect } from 'react';

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  resource: any;
  onDownload: (id: number) => void;
}

export function PreviewModal({ isOpen, onClose, resource, onDownload }: PreviewModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !resource) return null;

  const formatTextContent = (content: string) => {
    const lines = content.split('\n');
    return lines.map((line, i) => {
      const trimmed = line.trim();
      if (!trimmed) return null;
      if (trimmed === trimmed.toUpperCase() && trimmed.length < 100) {
        return <h3 key={i} className="text-xl font-bold text-[#3d5a80] mt-5 mb-3">{trimmed}</h3>;
      }
      return <p key={i} className="mb-4">{trimmed}</p>;
    }).filter(Boolean);
  };

  const renderPreview = () => {
    if (!resource.fileContent) {
      return (
        <div className="bg-gradient-to-br from-gray-100 to-gray-300 py-16 px-5 text-center rounded-lg text-gray-600">
          <div className="text-8xl mb-5">📄</div>
          <h3 className="text-xl font-bold mb-2">No Preview Available</h3>
          <p>File content not loaded. Please download to view.</p>
        </div>
      );
    }

    if (resource.fileType === 'application/pdf' || resource.fileExtension === 'pdf') {
      return (
        <>
          <div className="inline-block px-4 py-1.5 bg-cyan-600 text-white rounded-full text-xs font-bold mb-4">
            PDF DOCUMENT
          </div>
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <iframe
              src={resource.fileContent}
              className="w-full h-[500px] border-none"
              title="PDF Preview"
            />
          </div>
        </>
      );
    }

    if (resource.fileType?.startsWith('image/')) {
      return (
        <>
          <div className="inline-block px-4 py-1.5 bg-cyan-600 text-white rounded-full text-xs font-bold mb-4">
            IMAGE FILE
          </div>
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <img
              src={resource.fileContent}
              alt={resource.title}
              className="max-w-full h-auto mx-auto rounded-lg"
            />
          </div>
        </>
      );
    }

    if (['txt', 'doc', 'docx'].includes(resource.fileExtension)) {
      return (
        <>
          <div className="inline-block px-4 py-1.5 bg-cyan-600 text-white rounded-full text-xs font-bold mb-4">
            {resource.fileExtension.toUpperCase()} DOCUMENT
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-8 max-h-[500px] overflow-y-auto">
            <div className="text-gray-800 leading-relaxed">
              {formatTextContent(resource.fileContent)}
            </div>
          </div>
        </>
      );
    }

    return (
      <>
        <div className="inline-block px-4 py-1.5 bg-cyan-600 text-white rounded-full text-xs font-bold mb-4">
          {resource.fileExtension?.toUpperCase() || 'UNKNOWN'} FILE
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-8">
          <p><strong>File Name:</strong> {resource.fileName}</p>
          <p><strong>Type:</strong> {resource.fileType || 'Unknown'}</p>
          <p><strong>Size:</strong> {resource.fileSize}</p>
          <p className="mt-5 text-gray-600">Preview not available for this file type. Please download to view.</p>
        </div>
      </>
    );
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4 animate-fadeIn"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl animate-slideUp">
        <div className="bg-[#3d5a80] text-white px-8 py-5 rounded-t-xl flex justify-between items-center">
          <h2 className="text-xl font-bold">{resource.title}</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white hover:bg-opacity-20 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-8 overflow-y-auto flex-1">
          <div className="bg-gray-50 p-5 rounded-lg mb-5">
            <div className="flex justify-between py-2.5 border-b border-gray-300">
              <span className="font-bold text-[#3d5a80]">File Name:</span>
              <span className="text-gray-600">{resource.fileName}</span>
            </div>
            {resource.category && (
              <div className="flex justify-between py-2.5 border-b border-gray-300">
                <span className="font-bold text-[#3d5a80]">Category:</span>
                <span className="text-gray-600">{resource.category.replace(/-/g, ' ').toUpperCase()}</span>
              </div>
            )}
            <div className="flex justify-between py-2.5 border-b border-gray-300">
              <span className="font-bold text-[#3d5a80]">Upload Date:</span>
              <span className="text-gray-600">{resource.uploadDate}</span>
            </div>
            <div className="flex justify-between py-2.5 border-b border-gray-300">
              <span className="font-bold text-[#3d5a80]">File Size:</span>
              <span className="text-gray-600">{resource.fileSize}</span>
            </div>
            {resource.description && (
              <div className="flex justify-between py-2.5">
                <span className="font-bold text-[#3d5a80]">Description:</span>
                <span className="text-gray-600">{resource.description}</span>
              </div>
            )}
          </div>

          {renderPreview()}
        </div>

        <div className="px-8 py-5 border-t border-gray-200 flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-gray-600 hover:bg-gray-700 text-white rounded transition-colors"
          >
            Close
          </button>
          <button
            onClick={() => onDownload(resource.id)}
            className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white rounded transition-colors flex items-center gap-2"
          >
            <Download size={18} />
            Download File
          </button>
        </div>
      </div>
    </div>
  );
}
