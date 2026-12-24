import { useEffect, useState } from 'react';
import { Check, MessageCircle, ShoppingBag, X } from 'lucide-react';
import type { Product } from '../types/catalog';
import {
  buildSingleProductWhatsAppUrl,
  formatInstallment,
  formatPrice,
} from '../utils/format';

interface ProductModalProps {
  product: Product | null;
  initialSize?: number | null;
  onClose: () => void;
  onAddToBag: (product: Product, size: number) => void;
  onOpenBag: () => void;
}

const CATEGORY_LABELS: Record<Product['category'], string> = {
  street: 'Streetwear',
  casual: 'Casual',
  esportivo: 'Esportivo',
};

export function ProductModal({
  product,
  initialSize,
  onClose,
  onAddToBag,
  onOpenBag,
}: ProductModalProps) {
  const [activePhoto, setActivePhoto] = useState(0);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setActivePhoto(0);
    setSelectedSize(
      product && initialSize && product.sizes.includes(initialSize) ? initialSize : null,
    );
    setSizeError(false);
    setJustAdded(false);
  }, [product?.id, initialSize]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    onAddToBag(product, selectedSize);
    setSizeError(false);
    setJustAdded(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl border border-[#26262E] bg-[#0D0D10] sm:grid sm:max-h-[88vh] sm:grid-cols-12 sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes do produto"
          className="absolute top-3.5 right-3.5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-black"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: Gallery */}
        <div className="relative bg-black sm:col-span-6">
          <div className="aspect-[4/4] w-full overflow-hidden sm:aspect-auto sm:h-full">
            <img
              src={product.images[activePhoto] ?? product.images[0]}
              alt={`${product.brand} ${product.name}`}
              className="h-full w-full object-cover object-center"
            />
          </div>

          {product.images.length > 1 && (
            <div className="absolute right-3 bottom-3 left-3 flex justify-center gap-2">
              {product.images.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActivePhoto(idx)}
                  aria-label={`Ver foto ${idx + 1}`}
                  className={`h-14 w-12 overflow-hidden rounded-lg border-2 transition-opacity ${
                    activePhoto === idx
                      ? 'border-white opacity-100'
                      : 'border-white/25 opacity-65 hover:opacity-100'
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info & Size Selection */}
        <div className="flex flex-col justify-between overflow-y-auto p-5 sm:col-span-6 sm:p-7">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#9898A4]">
              <span className="font-semibold text-white">{product.brand}</span>
              <span>•</span>
              <span>{CATEGORY_LABELS[product.category]}</span>
            </div>

            <h2
              id="modal-product-title"
              className="mt-2 text-2xl font-extrabold text-white sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {product.name}
            </h2>

            <p className="mt-1 text-sm text-[#A5A5B1]">{product.colorway}</p>

            <div className="mt-4 border-y border-[#1E1E24] py-3.5">
              {typeof product.cashPrice === 'number' ? (
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-2xl font-extrabold tabular-nums text-white">
                      {formatPrice(product.cashPrice)}
                    </span>
                    <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      à vista (Pix / dinheiro)
                    </span>
                  </div>
                  {typeof product.cardPrice === 'number' && (
                    <p className="text-xs tabular-nums text-[#9A9AA6]">
                      ou{' '}
                      <span className="font-semibold text-[#E2E2EA]">
                        {formatPrice(product.cardPrice)}
                      </span>{' '}
                      no cartão em até{' '}
                      <span className="font-semibold text-[#E2E2EA]">
                        {formatInstallment(product.cardPrice)}
                      </span>
                    </p>
                  )}
                </div>
              ) : (
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold tabular-nums text-white">
                    {formatPrice(product.cardPrice)}
                  </span>
                  {typeof product.cardPrice !== 'number' && (
                    <span className="text-xs text-[#8A8A96]">
                      — confirme valor e disponibilidade no WhatsApp
                    </span>
                  )}
                </div>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#B6B6C2]">
              {product.description}
            </p>

            <p className="mt-2.5 text-xs text-[#82828E]">
              Acabamento: <span className="text-[#C8C8D2]">{product.material}</span>
            </p>

            {/* Size picker */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">
                  Escolha sua numeração
                </span>
                {sizeError && (
                  <span className="text-xs font-medium text-white underline">
                    Selecione um tamanho para continuar
                  </span>
                )}
              </div>

              <div className="mt-2.5 grid grid-cols-4 gap-2 sm:grid-cols-6">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => {
                        setSelectedSize(size);
                        setSizeError(false);
                        setJustAdded(false);
                      }}
                      className={`h-11 rounded-lg border text-sm font-semibold tabular-nums transition-colors ${
                        active
                          ? 'border-white bg-white text-black'
                          : 'border-[#292932] bg-[#141419] text-[#E4E4EA] hover:border-white/50'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-7 space-y-2.5 pt-2">
            {justAdded ? (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/35 bg-[#16161B] px-4 text-sm font-semibold text-white transition-colors hover:border-white"
                >
                  <Check className="h-4 w-4" />
                  <span>Adicionado (Tam {selectedSize})</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenBag();
                  }}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-black transition-colors hover:bg-[#E4E4E8]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Abrir sacola</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-black transition-colors hover:bg-[#E4E4E8]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>
                  {selectedSize
                    ? `Adicionar à sacola — Tam ${selectedSize}`
                    : 'Adicionar à sacola'}
                </span>
              </button>
            )}

            <a
              href={buildSingleProductWhatsAppUrl(product, selectedSize ?? undefined)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#2B2B34] bg-[#121216] px-5 text-xs font-semibold text-[#E6E6EC] transition-colors hover:border-white/50 hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Tirar dúvida deste modelo no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
