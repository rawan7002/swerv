import { STORE_CONFIG } from '../config/store';
import type { BagItem, DeliveryMethod, Product } from '../types/catalog';

const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export function formatPrice(price?: number): string {
  if (typeof price !== 'number') return 'Sob consulta';
  return brlFormatter.format(price);
}

export function buildSingleProductWhatsAppUrl(product: Product, size?: number): string {
  const lines = [
    `Olá, SWERV! Vi este modelo no catálogo online:`,
    ``,
    `• *${product.brand} ${product.name}*`,
    `• Cor: ${product.colorway}`,
    size ? `• Numeração: ${size}` : `• Numeração: a confirmar`,
    typeof product.price === 'number'
      ? `• Valor: ${formatPrice(product.price)}`
      : `• Gostaria de saber disponibilidade e valor.`,
  ];

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${text}`;
}

export function buildBagSummaryText(
  items: BagItem[],
  delivery: DeliveryMethod,
  customerName: string,
  notes: string,
): string {
  const totalPriced = items.reduce(
    (sum, item) => sum + (item.product.price ?? 0) * item.quantity,
    0,
  );
  const hasUnpriced = items.some((item) => typeof item.product.price !== 'number');

  const lines: string[] = [
    `Olá, SWERV! Montei minha sacola no catálogo online:`,
    ``,
    ...items.map((item, idx) => {
      const pricePart =
        typeof item.product.price === 'number'
          ? ` — ${formatPrice(item.product.price * item.quantity)}`
          : ` — sob consulta`;
      return `${idx + 1}. *${item.product.brand} ${item.product.name}* (${item.product.colorway})\n   Tam: ${item.size} | Qtd: ${item.quantity}${pricePart}`;
    }),
    ``,
    delivery === 'retirada'
      ? `Modalidade: Retirar na loja (${STORE_CONFIG.address}, ${STORE_CONFIG.cityState})`
      : `Modalidade: Entrega (combinar endereço e taxa)`,
  ];

  if (totalPriced > 0) {
    lines.push(
      hasUnpriced
        ? `Subtotal parcial (itens com valor): ${formatPrice(totalPriced)} + itens sob consulta`
        : `Total estimado: ${formatPrice(totalPriced)}`,
    );
  }

  if (customerName.trim()) {
    lines.push(`Nome: ${customerName.trim()}`);
  }
  if (notes.trim()) {
    lines.push(`Observação: ${notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildBagWhatsAppUrl(
  items: BagItem[],
  delivery: DeliveryMethod,
  customerName: string,
  notes: string,
): string {
  const text = encodeURIComponent(buildBagSummaryText(items, delivery, customerName, notes));
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${text}`;
}
