import { useEffect, useRef } from 'react';
import { Instagram, Search, ShoppingBag, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  isSearchOpen: boolean;
  onToggleSearch: () => void;
  bagCount: number;
  onOpenBag: () => void;
}

export function Header({
  searchQuery,
  onSearchChange,
  isSearchOpen,
  onToggleSearch,
  bagCount,
  onOpenBag,
}: HeaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      inputRef.current?.focus();
    }
  }, [isSearchOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#202026] bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        <a
          href="#topo"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
          aria-label="SWERV — Voltar ao topo"
        >
          <img
            src="/logo-swerv.png"
            alt="Logo SWERV"
            className="h-10 w-10 rounded-md object-contain sm:h-11 sm:w-11"
          />
          <div className="flex flex-col leading-none">
            <span
              className="text-lg font-extrabold tracking-[0.18em] text-white sm:text-xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              SWERV
            </span>
            <span className="mt-0.5 text-[11px] text-[#8E8E98]">
              Tobias Barreto, SE
            </span>
          </div>
        </a>

        <div className="hidden flex-1 justify-center px-6 md:flex">
          <div className="relative w-full max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7C7C86]"
              aria-hidden="true"
            />
            <input
              id="catalog-search-desktop"
              name="catalog-search-desktop"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar marca, modelo ou cor..."
              aria-label="Buscar calçados"
              className="w-full rounded-full border border-[#24242B] bg-[#0D0D10] py-2 pr-9 pl-10 text-sm text-white placeholder-[#7C7C86] transition-colors focus:border-white/50 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Limpar busca"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-[#8E8E98] hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onToggleSearch}
            aria-label={isSearchOpen ? 'Fechar busca' : 'Abrir busca'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#24242B] bg-[#0D0D10] text-[#E5E5EA] transition-colors hover:border-white/40 hover:text-white md:hidden"
          >
            {isSearchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
          </button>

          <a
            href={STORE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${STORE_CONFIG.instagramHandle}`}
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-[#24242B] bg-[#0D0D10] text-[#D4D4DC] transition-colors hover:border-white/40 hover:text-white sm:inline-flex"
          >
            <Instagram className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Abrir sacola com ${bagCount} ${bagCount === 1 ? 'par' : 'pares'}`}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-black transition-colors hover:bg-[#E4E4E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Sacola</span>
            <span className="inline-flex min-w-[20px] items-center justify-center rounded-full bg-black px-1.5 py-0.5 text-xs font-bold tabular-nums text-white">
              {bagCount}
            </span>
          </button>
        </div>
      </div>

      {isSearchOpen && (
        <div className="border-t border-[#1D1D22] bg-[#070709] px-4 py-3 md:hidden">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7C7C86]"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              id="catalog-search-mobile"
              name="catalog-search-mobile"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar Nike, Reserva, 9060, branco..."
              aria-label="Buscar calçados"
              className="w-full rounded-full border border-[#282830] bg-[#101014] py-2.5 pr-9 pl-10 text-sm text-white placeholder-[#7C7C86] focus:border-white/50 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Limpar busca"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#8E8E98] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
