import { useState } from 'react';
import { Upload } from 'lucide-react';

interface FileUploadProps {
  onUpload: (fileData: any) => void;
}

export function FileUpload({ onUpload }: FileUploadProps) {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
  });
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file) {
      alert('Please select a file');
      return;
    }

    const reader = new FileReader();

    reader.onload = (event) => {
      const fileData = {
        id: Date.now(),
        title: formData.title,
        category: formData.category,
        description: formData.description,
        fileName: file.name,
        fileSize: (file.size / 1024).toFixed(2) + ' KB',
        uploadDate: new Date().toLocaleDateString(),
        fileType: file.type,
        fileContent: event.target?.result as string,
        fileExtension: file.name.split('.').pop()?.toLowerCase() || '',
      };

      onUpload(fileData);

      setFormData({ title: '', category: '', description: '' });
      setFile(null);
      (e.target as HTMLFormElement).reset();
    };

    if (file.type.startsWith('image/') || file.type === 'application/pdf') {
      reader.readAsDataURL(file);
    } else {
      reader.readAsText(file);
    }
  };

  return (
    <div className="bg-gray-50 p-8 rounded-xl mb-10">
      <h3 className="text-xl font-bold text-[#3d5a80] mb-6">Upload New Resource</h3>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex flex-col">
          <label className="font-bold mb-2 text-[#3d5a80]">
            Select File (PDF, DOC, DOCX)
          </label>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            required
            className="px-3 py-2.5 border border-gray-300 rounded focus:outline-none focus:border-cyan-600 transition-colors"
          />
        </div>

        <div className="flex flex-col">
          <label className="font-bold mb-2 text-[#3d5a80]">Resource Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Enter resource title"
            required
            className="px-3 py-2.5 border border-gray-300 rounded focus:outline-none focus:border-cyan-600 transition-colors"
          />
        </div>

        <div className="flex flex-col">
          <label className="font-bold mb-2 text-[#3d5a80]">Category</label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            required
            className="px-3 py-2.5 border border-gray-300 rounded focus:outline-none focus:border-cyan-600 transition-colors"
          >
            <option value="">Select Category</option>
            <option value="literature">Literature</option>
            <option value="grammar">Grammar</option>
            <optgroup label="Academic - Paragraph">
              <option value="paragraph-descriptive">Paragraph - Descriptive</option>
              <option value="paragraph-narrative">Paragraph - Narrative</option>
              <option value="paragraph-expository">Paragraph - Expository</option>
            </optgroup>
            <optgroup label="Academic - Composition">
              <option value="composition-essay">Composition - Essay</option>
              <option value="composition-article">Composition - Article</option>
              <option value="composition-report">Composition - Report</option>
            </optgroup>
            <optgroup label="Academic - Dialogue">
              <option value="dialogue-formal">Dialogue - Formal</option>
              <option value="dialogue-informal">Dialogue - Informal</option>
            </optgroup>
            <optgroup label="Academic - Story">
              <option value="story-short">Story - Short Story</option>
              <option value="story-moral">Story - Moral Story</option>
            </optgroup>
            <optgroup label="Academic - Informal Letter">
              <option value="letter-personal">Informal Letter - Personal</option>
              <option value="letter-friendly">Informal Letter - Friendly</option>
            </optgroup>
            <optgroup label="Academic - Formal Letter">
              <option value="letter-business">Formal Letter - Business</option>
              <option value="letter-application">Formal Letter - Application</option>
            </optgroup>
            <option value="admission">Admission</option>
            <option value="notices">Notices</option>
          </select>
        </div>

        <div className="flex flex-col">
          <label className="font-bold mb-2 text-[#3d5a80]">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={4}
            placeholder="Enter description"
            className="px-3 py-2.5 border border-gray-300 rounded focus:outline-none focus:border-cyan-600 transition-colors"
          />
        </div>

        <button
          type="submit"
          className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded font-bold transition-colors flex items-center gap-2"
        >
          <Upload size={20} />
          Upload File
        </button>
      </form>
    </div>
  );
}
