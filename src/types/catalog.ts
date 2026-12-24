export type ProductCategory = 'street' | 'casual' | 'esportivo';

export interface Product {
  id: string;
  brand: string;
  name: string;
  colorway: string;
  category: ProductCategory;
  images: string[];
  sizes: number[];
  /** Valor à vista (Pix ou dinheiro). Deixe undefined para "Sob consulta". */
  cashPrice?: number;
  /** Valor no cartão. Deixe undefined se igual ou sob consulta. */
  cardPrice?: number;
  featured?: boolean;
  badge?: string;
  description: string;
  material: string;
}

export interface BagItem {
  product: Product;
  size: number;
  quantity: number;
}

export type DeliveryMethod = 'retirada' | 'entrega';
export type PaymentMethod = 'avista' | 'cartao';
