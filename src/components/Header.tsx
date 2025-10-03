import { Search } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  onSearch: (term: string) => void;
}

export function Header({ onSearch }: HeaderProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = () => {
    onSearch(searchTerm);
  };

  return (
    <header className="bg-[#3d5a80] text-white py-5 shadow-md">
      <div className="max-w-7xl mx-auto px-5 flex justify-between items-center flex-wrap gap-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-200 rounded-full flex items-center justify-center text-4xl shadow-lg">
            🦅
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-1">English is Power</h1>
            <p className="text-sm opacity-90">Nurturing young recruits with pride and care.</p>
          </div>
        </div>
        <div className="flex gap-0">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Search..."
            className="px-4 py-2.5 border-none rounded-l text-gray-800 w-64 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
          <button
            onClick={handleSearch}
            className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-700 transition-colors rounded-r font-bold flex items-center gap-2"
          >
            <Search size={18} />
            Search
          </button>
        </div>
      </div>
    </header>
  );
}
