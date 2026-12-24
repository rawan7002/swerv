import { Images, Plus } from 'lucide-react';
import type { Product } from '../types/catalog';
import { formatInstallment, formatPrice } from '../utils/format';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  const hasSecondaryPhoto = product.images.length > 1;
  const minSize = Math.min(...product.sizes);
  const maxSize = Math.max(...product.sizes);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#1E1E24] bg-[#0B0B0E] transition-colors duration-200 hover:border-[#42424E]">
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="relative aspect-[3/4] w-full overflow-hidden bg-black text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-inset"
      >
        <img
          src={product.images[0]}
          alt={`${product.brand} ${product.name} — ${product.colorway}`}
          loading="eager"
          decoding="async"
          className={`h-full w-full object-cover object-center transition-all duration-500 ease-out ${
            hasSecondaryPhoto
              ? 'group-hover:scale-[1.03] group-hover:opacity-0'
              : 'group-hover:scale-[1.04]'
          }`}
        />

        {hasSecondaryPhoto && (
          <img
            src={product.images[1]}
            alt={`${product.brand} ${product.name} — detalhe`}
            loading="lazy"
            decoding="async"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:opacity-100"
          />
        )}

        <div className="pointer-events-none absolute top-2.5 right-2.5 left-2.5 flex items-start justify-between gap-2">
          {product.badge ? (
            <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-black">
              {product.badge}
            </span>
          ) : (
            <span />
          )}

          {hasSecondaryPhoto && (
            <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/70 px-2 py-1 text-[11px] font-medium text-[#E5E5EA] backdrop-blur-sm">
              <Images className="h-3 w-3" />
              <span>{product.images.length}</span>
            </span>
          )}
        </div>
      </button>

      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#8F8F9C]">{product.brand}</span>
            <span className="text-[11px] tabular-nums text-[#73737E]">
              Tam {minSize}–{maxSize}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelect(product)}
            className="mt-1 block text-left focus:outline-none"
          >
            <h3
              className="line-clamp-1 text-sm font-bold text-white transition-colors group-hover:text-white sm:text-base"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {product.name}
            </h3>
            <p className="mt-0.5 line-clamp-1 text-xs text-[#91919D]">
              {product.colorway}
            </p>
          </button>
        </div>

        <div className="mt-3.5 flex items-end justify-between gap-2 border-t border-[#1B1B21] pt-3">
          <div className="min-w-0 leading-tight">
            {typeof product.cashPrice === 'number' ? (
              <>
                <div className="flex flex-wrap items-baseline gap-x-1">
                  <span className="text-sm font-bold tabular-nums text-white sm:text-base">
                    {formatPrice(product.cashPrice)}
                  </span>
                  <span className="text-[10px] font-medium text-[#A2A2AE]">
                    à vista
                  </span>
                </div>
                {typeof product.cardPrice === 'number' && (
                  <span className="mt-1 block text-[10px] leading-snug tabular-nums text-[#838391] sm:text-[11px]">
                    {formatPrice(product.cardPrice)} · até{' '}
                    {formatInstallment(product.cardPrice)}
                  </span>
                )}
              </>
            ) : (
              <span className="text-xs font-semibold tabular-nums text-[#F2F2F5] sm:text-sm">
                {formatPrice(product.cardPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelect(product)}
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#2D2D36] bg-[#141419] px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-black sm:px-3"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Escolher</span>
          </button>
        </div>
      </div>
    </article>
  );
}
