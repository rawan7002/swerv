export type ProductCategory = 'street' | 'casual' | 'esportivo';

export interface Product {
  id: string;
  brand: string;
  name: string;
  colorway: string;
  category: ProductCategory;
  images: string[];
  sizes: number[];
  /** Defina um valor numérico (ex: 349.9) para exibir preço fixo. Deixe undefined para "Sob consulta". */
  price?: number;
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
