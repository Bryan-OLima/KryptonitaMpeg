import React, { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';

export type FilterType = 'all' | 'game' | 'book';

interface PaginationControlsProps {
  onCreateOpen: () => void;
  onSearch?: (term: string) => void;
  onFilter?: (type: FilterType) => void;
}

const FILTER_OPTIONS: { value: FilterType; label: string }[] = [
  { value: 'all',  label: '🔹 TODOS'  },
  { value: 'game', label: '🎮 JOGOS'  },
  { value: 'book', label: '📖 LIVROS' },
];

const PaginationControls: React.FC<PaginationControlsProps> = ({
  onCreateOpen,
  onSearch,
  onFilter,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    onSearch?.(e.target.value);
  };

  const handleFilterSelect = (type: FilterType) => {
    setActiveFilter(type);
    onFilter?.(type);
    setShowFilter(false);
  };

  return (
    <div className="flex flex-col md:flex-row justify-between items-center w-full mb-8 gap-4">
      {/* Left: Create New */}
      <button
        onClick={onCreateOpen}
        className="font-pixel text-[10px] text-pink-400 border border-pink-500/40 px-4 py-2 hover:bg-pink-500/10 transition-all shadow-[0_0_10px_rgba(236,72,153,0.2)] hover:shadow-[0_0_15px_rgba(236,72,153,0.4)]"
      >
        ➕ CRIAR NOVO
      </button>

      {/* Right: Search + Filter */}
      <div
        className={`relative flex items-center transition-all duration-300 ease-out border border-yellow-500/30 bg-yellow-500/5 hover:bg-yellow-500/10 focus-within:border-yellow-400 focus-within:shadow-[0_0_15px_rgba(250,204,21,0.3)] rounded ${
          isFocused || searchTerm ? 'w-full md:w-[476px]' : 'w-full md:w-[226px]'
        }`}
      >
        <Search size={14} className="absolute left-3 text-yellow-500/60" />
        <input
          type="text"
          placeholder="PESQUISAR..."
          value={searchTerm}
          onChange={handleSearchChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="w-full bg-transparent border-none outline-none font-pixel text-[10px] text-yellow-400 placeholder-yellow-500/50 py-2.5 pl-9 pr-10"
        />

        {(isFocused || searchTerm) && (
          <div className="absolute right-2">
            <button
              className={`p-1 transition-colors ${activeFilter !== 'all' ? 'text-yellow-400' : 'text-yellow-500/60 hover:text-yellow-400'}`}
              title="Filtrar por tipo"
              onMouseDown={(e) => { e.preventDefault(); setShowFilter(prev => !prev); }}
            >
              <SlidersHorizontal size={14} />
            </button>

            {showFilter && (
              <div className="absolute right-0 top-8 z-50 bg-[#0a0815] border border-yellow-500/30 rounded shadow-[0_0_20px_rgba(250,204,21,0.15)] overflow-hidden min-w-[120px]">
                {FILTER_OPTIONS.map(opt => (
                  <button
                    key={opt.value}
                    onMouseDown={(e) => { e.preventDefault(); handleFilterSelect(opt.value); }}
                    className={`w-full text-left px-3 py-2 font-pixel text-[8px] tracking-wider transition-colors ${
                      activeFilter === opt.value
                        ? 'bg-yellow-500/20 text-yellow-300'
                        : 'text-gray-400 hover:bg-yellow-500/10 hover:text-yellow-400'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export const PageIndicators: React.FC<{
  currentPage: number;
  totalPages: number;
  onPageClick: (p: number) => void;
}> = ({ currentPage, totalPages, onPageClick }) => (
  <div className="flex justify-center items-center gap-2 mt-12 mb-8">
    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
      <button
        key={page}
        onClick={() => onPageClick(page)}
        className={`w-8 h-8 font-pixel text-[10px] flex items-center justify-center transition-all border ${
          currentPage === page
            ? 'bg-pink-500 border-pink-400 text-white shadow-[0_0_10px_rgba(236,72,153,0.5)]'
            : 'border-gray-800 text-gray-500 hover:border-pink-500/50 hover:text-pink-300'
        }`}
      >
        {page}
      </button>
    ))}
  </div>
);

export default PaginationControls;
