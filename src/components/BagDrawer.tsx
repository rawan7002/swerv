import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import type { BagItem, DeliveryMethod, PaymentMethod } from '../types/catalog';
import {
  buildBagSummaryText,
  buildBagWhatsAppUrl,
  formatInstallment,
  formatPrice,
  getUnitPrice,
} from '../utils/format';

interface BagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: BagItem[];
  onUpdateQty: (productId: string, size: number, delta: number) => void;
  onRemoveItem: (productId: string, size: number) => void;
  onClearBag: () => void;
}

export function BagDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  const [delivery, setDelivery] = useState<DeliveryMethod>('retirada');
  const [payment, setPayment] = useState<PaymentMethod>('avista');
  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalPairs = items.reduce((sum, item) => sum + item.quantity, 0);
  const pricedSubtotal = items.reduce(
    (sum, item) => sum + (getUnitPrice(item.product, payment) ?? 0) * item.quantity,
    0,
  );
  const altPayment: PaymentMethod = payment === 'avista' ? 'cartao' : 'avista';
  const altSubtotal = items.reduce(
    (sum, item) => sum + (getUnitPrice(item.product, altPayment) ?? 0) * item.quantity,
    0,
  );
  const hasUnpriced = items.some(
    (item) => typeof getUnitPrice(item.product, payment) !== 'number',
  );

  const handleCopySummary = async () => {
    const summary = buildBagSummaryText(
      items,
      delivery,
      payment,
      customerName,
      notes,
    );
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const whatsappUrl = buildBagWhatsAppUrl(
    items,
    delivery,
    payment,
    customerName,
    notes,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Sua sacola"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[#24242C] bg-[#0B0B0E]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1E1E24] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-white" />
            <h2
              className="text-lg font-bold text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Sua sacola
            </h2>
            <span className="rounded-full bg-[#1B1B22] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[#D4D4DC]">
              {totalPairs} {totalPairs === 1 ? 'par' : 'pares'}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar sacola"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#272730] text-[#C8C8D2] transition-colors hover:border-white hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#25252E] bg-[#121216]">
              <ShoppingBag className="h-6 w-6 text-[#8F8F9C]" />
            </div>
            <p
              className="mt-4 text-base font-bold text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Sua sacola está vazia
            </p>
            <p className="mt-1.5 max-w-xs text-sm text-[#8E8E9B]">
              Escolha os pares no catálogo, selecione o tamanho e finalize seu pedido direto no WhatsApp.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black hover:bg-[#E4E4E8]"
            >
              Explorar modelos
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
              {items.map((item) => {
                const unitPrice = getUnitPrice(item.product, payment);
                return (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="flex gap-3.5 rounded-xl border border-[#1E1E24] bg-[#111115] p-3"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={`${item.product.brand} ${item.product.name}`}
                      className="h-20 w-16 shrink-0 rounded-lg object-cover"
                    />

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-[#8E8E9A]">
                            {item.product.brand}
                          </p>
                          <h3 className="truncate text-sm font-bold text-white">
                            {item.product.name}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#9C9CA8]">
                            Tam <span className="font-semibold text-white">{item.size}</span>
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.product.id, item.size)}
                          aria-label={`Remover ${item.product.name} tamanho ${item.size}`}
                          className="rounded-md p-1 text-[#7D7D8A] transition-colors hover:text-white"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold tabular-nums text-[#E5E5EB]">
                          {formatPrice(
                            typeof unitPrice === 'number'
                              ? unitPrice * item.quantity
                              : undefined,
                          )}
                        </span>

                        <div className="inline-flex items-center rounded-full border border-[#282832] bg-[#0B0B0E]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                            aria-label="Diminuir quantidade"
                            className="flex h-7 w-7 items-center justify-center text-[#C8C8D2] hover:text-white"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[24px] text-center text-xs font-semibold tabular-nums text-white">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                            aria-label="Aumentar quantidade"
                            className="flex h-7 w-7 items-center justify-center text-[#C8C8D2] hover:text-white"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Payment, Delivery & Customer Details */}
              <div className="space-y-3 border-t border-[#1E1E24] pt-4">
                <div>
                  <span className="block text-xs font-semibold text-[#C8C8D2]">
                    Forma de pagamento
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPayment('avista')}
                      className={`rounded-lg border px-3 py-2.5 text-left text-xs transition-colors ${
                        payment === 'avista'
                          ? 'border-white bg-white text-black'
                          : 'border-[#25252E] bg-[#121216] text-[#C8C8D2] hover:border-[#4A4A56]'
                      }`}
                    >
                      <span className="block font-bold">À vista</span>
                      <span
                        className={`mt-0.5 block text-[11px] ${
                          payment === 'avista' ? 'text-black/70' : 'text-[#8C8C98]'
                        }`}
                      >
                        Pix ou dinheiro
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPayment('cartao')}
                      className={`rounded-lg border px-3 py-2.5 text-left text-xs transition-colors ${
                        payment === 'cartao'
                          ? 'border-white bg-white text-black'
                          : 'border-[#25252E] bg-[#121216] text-[#C8C8D2] hover:border-[#4A4A56]'
                      }`}
                    >
                      <span className="block font-bold">Cartão</span>
                      <span
                        className={`mt-0.5 block text-[11px] ${
                          payment === 'cartao' ? 'text-black/70' : 'text-[#8C8C98]'
                        }`}
                      >
                        Em até {STORE_CONFIG.maxInstallments}x
                      </span>
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#C8C8D2]">
                    Como prefere receber?
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDelivery('retirada')}
                      className={`rounded-lg border px-3 py-2.5 text-left text-xs transition-colors ${
                        delivery === 'retirada'
                          ? 'border-white bg-white text-black'
                          : 'border-[#25252E] bg-[#121216] text-[#C8C8D2] hover:border-[#4A4A56]'
                      }`}
                    >
                      <span className="block font-bold">Retirar na loja</span>
                      <span
                        className={`mt-0.5 block text-[11px] ${
                          delivery === 'retirada' ? 'text-black/70' : 'text-[#8C8C98]'
                        }`}
                      >
                        Tobias Barreto / SE
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDelivery('entrega')}
                      className={`rounded-lg border px-3 py-2.5 text-left text-xs transition-colors ${
                        delivery === 'entrega'
                          ? 'border-white bg-white text-black'
                          : 'border-[#25252E] bg-[#121216] text-[#C8C8D2] hover:border-[#4A4A56]'
                      }`}
                    >
                      <span className="block font-bold">Entrega</span>
                      <span
                        className={`mt-0.5 block text-[11px] ${
                          delivery === 'entrega' ? 'text-black/70' : 'text-[#8C8C98]'
                        }`}
                      >
                        Combinar no WhatsApp
                      </span>
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="bag-customer-name"
                    className="block text-xs font-medium text-[#A5A5B2]"
                  >
                    Seu nome (opcional)
                  </label>
                  <input
                    id="bag-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ex: Lucas"
                    className="mt-1 w-full rounded-lg border border-[#24242C] bg-[#121216] px-3 py-2 text-sm text-white placeholder-[#6E6E7A] focus:border-white/50 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bag-notes"
                    className="block text-xs font-medium text-[#A5A5B2]"
                  >
                    Observação (opcional)
                  </label>
                  <input
                    id="bag-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex: Quero provar o 40 e o 41"
                    className="mt-1 w-full rounded-lg border border-[#24242C] bg-[#121216] px-3 py-2 text-sm text-white placeholder-[#6E6E7A] focus:border-white/50 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Footer Checkout */}
            <div className="border-t border-[#1E1E24] bg-[#08080A] px-5 py-4">
              <div className="mb-3 space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#9E9EAB]">
                    {payment === 'avista' ? 'Total à vista' : 'Total no cartão'} ({totalPairs}{' '}
                    {totalPairs === 1 ? 'par' : 'pares'})
                  </span>
                  <span className="font-bold tabular-nums text-white">
                    {pricedSubtotal > 0
                      ? hasUnpriced
                        ? `${formatPrice(pricedSubtotal)} + sob consulta`
                        : formatPrice(pricedSubtotal)
                      : 'Confirmar no WhatsApp'}
                  </span>
                </div>

                {pricedSubtotal > 0 && payment === 'cartao' && (
                  <div className="flex items-center justify-between text-xs text-[#B6B6C2]">
                    <span>Parcelamento no cartão</span>
                    <span className="font-semibold tabular-nums text-white">
                      em até {formatInstallment(pricedSubtotal)}
                    </span>
                  </div>
                )}

                {pricedSubtotal > 0 && altSubtotal > 0 && altSubtotal !== pricedSubtotal && (
                  <div className="flex items-center justify-between text-[11px] text-[#7E7E8A]">
                    <span>
                      {altPayment === 'cartao'
                        ? `Ou no cartão (até ${formatInstallment(altSubtotal)})`
                        : 'Ou à vista (Pix / dinheiro)'}
                    </span>
                    <span className="tabular-nums">{formatPrice(altSubtotal)}</span>
                  </div>
                )}
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-black transition-colors hover:bg-[#E4E4E8]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Enviar pedido no WhatsApp</span>
              </a>

              <div className="mt-2.5 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B0B0BC] hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-white" />
                      <span>Resumo copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copiar resumo</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onClearBag}
                  className="text-xs text-[#7E7E8A] hover:text-white"
                >
                  Limpar sacola
                </button>
              </div>

              <p className="mt-3 text-[11px] text-[#6E6E7A]">
                {STORE_CONFIG.address} — {STORE_CONFIG.cityState}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
