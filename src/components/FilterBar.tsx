import { RotateCcw, X } from 'lucide-react';
import { ALL_BRANDS, ALL_SIZES, BRAND_COUNTS } from '../data/products';
import type { ProductCategory } from '../types/catalog';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

interface FilterBarProps {
  selectedCategory: ProductCategory | 'todos';
  onCategoryChange: (cat: ProductCategory | 'todos') => void;
  selectedBrand: string;
  onBrandChange: (brand: string) => void;
  selectedSize: number | null;
  onSizeChange: (size: number | null) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  searchQuery: string;
  onClearSearch: () => void;
  totalFiltered: number;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

const CATEGORIES: { value: ProductCategory | 'todos'; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'street', label: 'Street' },
  { value: 'casual', label: 'Casual' },
  { value: 'esportivo', label: 'Esportivo' },
];

const CATEGORY_LABEL_MAP: Record<ProductCategory, string> = {
  street: 'Street',
  casual: 'Casual',
  esportivo: 'Esportivo',
};

export function FilterBar({
  selectedCategory,
  onCategoryChange,
  selectedBrand,
  onBrandChange,
  selectedSize,
  onSizeChange,
  sortBy,
  onSortChange,
  searchQuery,
  onClearSearch,
  totalFiltered,
  hasActiveFilters,
  onResetFilters,
}: FilterBarProps) {
  return (
    <div
      id="catalogo"
      className="sticky top-16 z-30 scroll-mt-16 border-b border-[#1E1E24] bg-black/94 backdrop-blur-md sm:top-[72px] sm:scroll-mt-[72px]"
    >
      <div className="mx-auto max-w-7xl space-y-3 px-4 py-4 sm:px-6 lg:px-8">
        {/* Row 1: Category tabs + Size filter */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onCategoryChange(cat.value)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'bg-white text-black'
                      : 'border border-[#24242B] bg-[#0D0D10] text-[#B8B8C2] hover:border-[#4A4A56] hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              <span className="mr-1 hidden text-xs text-[#7D7D89] sm:inline">Tam:</span>
              {ALL_SIZES.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => onSizeChange(active ? null : size)}
                    aria-pressed={active}
                    className={`h-8 min-w-[34px] shrink-0 rounded-md px-2 text-xs font-semibold tabular-nums transition-colors ${
                      active
                        ? 'bg-white text-black'
                        : 'border border-[#24242B] bg-[#0D0D10] text-[#A8A8B4] hover:border-[#4A4A56] hover:text-white'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            <select
              id="catalog-sort"
              name="catalog-sort"
              aria-label="Ordenar catálogo"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="h-8 rounded-md border border-[#24242B] bg-[#0D0D10] px-2.5 text-xs font-medium text-[#D6D6DF] transition-colors hover:border-[#4A4A56] focus:border-white/50 focus:outline-none"
            >
              <option value="featured">Destaques</option>
              <option value="price-asc">Menor preço</option>
              <option value="price-desc">Maior preço</option>
            </select>
          </div>
        </div>

        {/* Row 2: Brand pills with live counts + counter / reset */}
        <div className="flex items-start justify-between gap-3">
          <div
            className="flex flex-1 items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar md:flex-wrap md:overflow-visible"
            role="group"
            aria-label="Filtrar por marca"
          >
            <button
              type="button"
              aria-pressed={selectedBrand === 'todas'}
              onClick={() => onBrandChange('todas')}
              className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedBrand === 'todas'
                  ? 'border border-white bg-white text-black'
                  : 'border border-[#22222A] bg-[#0C0C0F] text-[#9A9AA6] hover:border-[#4A4A56] hover:text-white'
              }`}
            >
              Todas as marcas
            </button>
            {ALL_BRANDS.map((brand) => {
              const active = selectedBrand === brand;
              const count = BRAND_COUNTS[brand] ?? 0;
              return (
                <button
                  key={brand}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onBrandChange(active ? 'todas' : brand)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'border border-white bg-white font-semibold text-black'
                      : 'border border-[#22222A] bg-[#0C0C0F] text-[#A4A4B0] hover:border-[#4A4A56] hover:text-white'
                  }`}
                >
                  <span>{brand}</span>
                  <span
                    className={`text-[10px] tabular-nums ${
                      active ? 'text-black/70' : 'text-[#6E6E7A]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="hidden shrink-0 items-center gap-3 pt-1 sm:flex">
            <span className="text-xs tabular-nums text-[#8A8A96]">
              {totalFiltered} {totalFiltered === 1 ? 'modelo' : 'modelos'}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-white underline-offset-4 hover:underline"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Limpar</span>
              </button>
            )}
          </div>
        </div>

        {/* Row 3: Active Filter Chips (makes current state crystal clear & 1-tap removable) */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs">
            <span className="text-[#7C7C88]">Filtros ativos:</span>
            {selectedBrand !== 'todas' && (
              <button
                type="button"
                onClick={() => onBrandChange('todas')}
                className="inline-flex items-center gap-1 rounded-full border border-white/30 bg-[#16161B] px-2.5 py-1 text-white hover:border-white"
              >
                <span>Marca: {selectedBrand}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {selectedCategory !== 'todos' && (
              <button
                type="button"
                onClick={() => onCategoryChange('todos')}
                className="inline-flex items-center gap-1 rounded-full border border-white/30 bg-[#16161B] px-2.5 py-1 text-white hover:border-white"
              >
                <span>Estilo: {CATEGORY_LABEL_MAP[selectedCategory]}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {selectedSize !== null && (
              <button
                type="button"
                onClick={() => onSizeChange(null)}
                className="inline-flex items-center gap-1 rounded-full border border-white/30 bg-[#16161B] px-2.5 py-1 text-white hover:border-white"
              >
                <span>Tam: {selectedSize}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {searchQuery.trim() && (
              <button
                type="button"
                onClick={onClearSearch}
                className="inline-flex items-center gap-1 rounded-full border border-white/30 bg-[#16161B] px-2.5 py-1 text-white hover:border-white"
              >
                <span>Busca: &ldquo;{searchQuery.trim()}&rdquo;</span>
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
