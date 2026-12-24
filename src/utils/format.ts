import { STORE_CONFIG } from '../config/store';
import type {
  BagItem,
  DeliveryMethod,
  PaymentMethod,
  Product,
} from '../types/catalog';

const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export function formatPrice(price?: number): string {
  if (typeof price !== 'number') return 'Sob consulta';
  return brlFormatter.format(price);
}

export function formatInstallment(
  cardPrice?: number,
  installments = STORE_CONFIG.maxInstallments,
): string | null {
  if (typeof cardPrice !== 'number' || installments <= 0) return null;
  return `${installments}x de ${brlFormatter.format(cardPrice / installments)}`;
}

export function getUnitPrice(
  product: Product,
  payment: PaymentMethod = 'avista',
): number | undefined {
  if (payment === 'cartao') {
    return product.cardPrice ?? product.cashPrice;
  }
  return product.cashPrice ?? product.cardPrice;
}

export function buildSingleProductWhatsAppUrl(
  product: Product,
  size?: number,
): string {
  const priceLines: string[] = [];
  if (typeof product.cashPrice === 'number') {
    priceLines.push(`• À vista (Pix/Dinheiro): ${formatPrice(product.cashPrice)}`);
  }
  if (typeof product.cardPrice === 'number') {
    const inst = formatInstallment(product.cardPrice);
    priceLines.push(
      `• Cartão: ${formatPrice(product.cardPrice)}${inst ? ` (até ${inst})` : ''}`,
    );
  }
  if (priceLines.length === 0) {
    priceLines.push(`• Gostaria de saber disponibilidade e valor.`);
  }

  const lines = [
    `Olá, SWERV! Vi este modelo no catálogo online:`,
    ``,
    `• *${product.brand} ${product.name}*`,
    `• Cor: ${product.colorway}`,
    size ? `• Numeração: ${size}` : `• Numeração: a confirmar`,
    ...priceLines,
  ];

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${text}`;
}

export function buildBagSummaryText(
  items: BagItem[],
  delivery: DeliveryMethod,
  payment: PaymentMethod,
  customerName: string,
  notes: string,
): string {
  const totalCash = items.reduce(
    (sum, item) => sum + (getUnitPrice(item.product, 'avista') ?? 0) * item.quantity,
    0,
  );
  const totalCard = items.reduce(
    (sum, item) => sum + (getUnitPrice(item.product, 'cartao') ?? 0) * item.quantity,
    0,
  );
  const hasUnpriced = items.some(
    (item) => typeof getUnitPrice(item.product, payment) !== 'number',
  );

  const lines: string[] = [
    `Olá, SWERV! Montei minha sacola no catálogo online:`,
    ``,
    ...items.map((item, idx) => {
      const unit = getUnitPrice(item.product, payment);
      const pricePart =
        typeof unit === 'number'
          ? ` — ${formatPrice(unit * item.quantity)}`
          : ` — sob consulta`;
      return `${idx + 1}. *${item.product.brand} ${item.product.name}* (${item.product.colorway})\n   Tam: ${item.size} | Qtd: ${item.quantity}${pricePart}`;
    }),
    ``,
    `Pagamento escolhido: ${
      payment === 'avista'
        ? 'À vista (Pix / Dinheiro)'
        : `Cartão (até ${STORE_CONFIG.maxInstallments}x)`
    }`,
    delivery === 'retirada'
      ? `Modalidade: Retirar na loja (${STORE_CONFIG.address}, ${STORE_CONFIG.cityState})`
      : `Modalidade: Entrega (combinar endereço e taxa)`,
  ];

  const selectedTotal = payment === 'avista' ? totalCash : totalCard;
  if (selectedTotal > 0) {
    if (payment === 'cartao') {
      const inst = formatInstallment(selectedTotal);
      lines.push(
        hasUnpriced
          ? `Total no cartão (itens com valor): ${formatPrice(selectedTotal)} + itens sob consulta`
          : `Total no cartão: ${formatPrice(selectedTotal)}${inst ? ` (em até ${inst})` : ''}`,
      );
    } else {
      lines.push(
        hasUnpriced
          ? `Total à vista (itens com valor): ${formatPrice(selectedTotal)} + itens sob consulta`
          : `Total à vista: ${formatPrice(selectedTotal)}`,
      );
    }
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
  payment: PaymentMethod,
  customerName: string,
  notes: string,
): string {
  const text = encodeURIComponent(
    buildBagSummaryText(items, delivery, payment, customerName, notes),
  );
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${text}`;
}
