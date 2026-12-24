import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, ShoppingBag } from 'lucide-react';
import { BagDrawer } from './components/BagDrawer';
import { FilterBar, type SortOption } from './components/FilterBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { ShowroomBackdrop } from './components/ShowroomBackdrop';
import { StoreFooter } from './components/StoreFooter';
import { normalizeText, PRODUCTS } from './data/products';
import type { BagItem, Product, ProductCategory } from './types/catalog';

const BAG_STORAGE_KEY = 'swerv_catalog_bag_v1';

function loadInitialBag(): BagItem[] {
  try {
    const raw = localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { id: string; size: number; quantity: number }[];
    return parsed
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        if (!product) return null;
        return { product, size: entry.size, quantity: Math.max(1, entry.quantity) };
      })
      .filter((item): item is BagItem => item !== null);
  } catch {
    return [];
  }
}

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'todos'>('todos');
  const [selectedBrand, setSelectedBrand] = useState('todas');
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<BagItem[]>(loadInitialBag);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const catalogAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const compact = bagItems.map((item) => ({
        id: item.product.id,
        size: item.size,
        quantity: item.quantity,
      }));
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const featuredProducts = useMemo(() => PRODUCTS.filter((p) => p.featured), []);

  const scrollCatalogIntoView = () => {
    const anchor = catalogAnchorRef.current;
    if (!anchor) return;
    const rect = anchor.getBoundingClientRect();
    // If user is scrolled deep past the start of the catalog grid, bring results smoothly into view
    if (rect.top < 72 || rect.top > window.innerHeight * 0.72) {
      anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  /**
   * Smart Brand Filter: clicking ANY brand guarantees its sneakers appear immediately.
   * If an active category, size, or search conflicts and would yield 0 products for that brand,
   * automatically relaxes only the conflicting filter(s).
   */
  const handleBrandChange = (nextBrand: string) => {
    setSelectedBrand(nextBrand);

    if (nextBrand !== 'todas') {
      const brandProducts = PRODUCTS.filter((p) => p.brand === nextBrand);

      let nextCategory = selectedCategory;
      if (
        nextCategory !== 'todos' &&
        !brandProducts.some((p) => p.category === nextCategory)
      ) {
        nextCategory = 'todos';
        setSelectedCategory('todos');
      }

      let nextSize = selectedSize;
      if (
        nextSize !== null &&
        !brandProducts.some(
          (p) =>
            (nextCategory === 'todos' || p.category === nextCategory) &&
            p.sizes.includes(nextSize!),
        )
      ) {
        nextSize = null;
        setSelectedSize(null);
      }

      const normQ = normalizeText(searchQuery);
      if (
        normQ &&
        !brandProducts.some((p) =>
          normalizeText(`${p.brand} ${p.name} ${p.colorway} ${p.category} ${p.material}`).includes(
            normQ,
          ),
        )
      ) {
        setSearchQuery('');
      }
    }

    scrollCatalogIntoView();
  };

  /**
   * Smart Category Filter: clicking Street / Casual / Esportivo always shows products
   * in that category, automatically clearing a conflicting brand or size if needed.
   */
  const handleCategoryChange = (nextCategory: ProductCategory | 'todos') => {
    setSelectedCategory(nextCategory);

    if (nextCategory !== 'todos') {
      const catProducts = PRODUCTS.filter((p) => p.category === nextCategory);

      if (
        selectedBrand !== 'todas' &&
        !catProducts.some((p) => p.brand === selectedBrand)
      ) {
        setSelectedBrand('todas');
      }

      if (
        selectedSize !== null &&
        !catProducts.some((p) => p.sizes.includes(selectedSize))
      ) {
        setSelectedSize(null);
      }
    }

    scrollCatalogIntoView();
  };

  /**
   * Smart Size Filter: clicking a size ensures matching products are shown,
   * clearing a conflicting brand/category only if that exact combo has 0 pairs.
   */
  const handleSizeChange = (nextSize: number | null) => {
    setSelectedSize(nextSize);

    if (nextSize !== null) {
      const hasCurrentCombo = PRODUCTS.some(
        (p) =>
          (selectedCategory === 'todos' || p.category === selectedCategory) &&
          (selectedBrand === 'todas' || p.brand === selectedBrand) &&
          p.sizes.includes(nextSize),
      );
      if (!hasCurrentCombo) {
        setSelectedBrand('todas');
        const hasCatWithSize = PRODUCTS.some(
          (p) =>
            (selectedCategory === 'todos' || p.category === selectedCategory) &&
            p.sizes.includes(nextSize),
        );
        if (!hasCatWithSize) {
          setSelectedCategory('todos');
        }
      }
    }

    scrollCatalogIntoView();
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (value.trim()) {
      scrollCatalogIntoView();
    }
  };

  const filteredProducts = useMemo(() => {
    const q = normalizeText(searchQuery);
    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'todos' && product.category !== selectedCategory) {
        return false;
      }
      if (selectedBrand !== 'todas' && product.brand !== selectedBrand) {
        return false;
      }
      if (selectedSize !== null && !product.sizes.includes(selectedSize)) {
        return false;
      }
      if (q) {
        const haystack = normalizeText(
          `${product.brand} ${product.name} ${product.colorway} ${product.category} ${product.material}`,
        );
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort(
        (a, b) => (a.cashPrice ?? Infinity) - (b.cashPrice ?? Infinity),
      );
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => (b.cashPrice ?? -1) - (a.cashPrice ?? -1));
    }
    return list;
  }, [searchQuery, selectedCategory, selectedBrand, selectedSize, sortBy]);

  const hasActiveFilters =
    selectedCategory !== 'todos' ||
    selectedBrand !== 'todas' ||
    selectedSize !== null ||
    searchQuery.trim().length > 0;

  const bagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems],
  );

  const handleResetFilters = () => {
    setSelectedCategory('todos');
    setSelectedBrand('todas');
    setSelectedSize(null);
    setSearchQuery('');
  };

  const handleAddToBag = (product: Product, size: number) => {
    setBagItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size,
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
    setToastMessage(`${product.brand} ${product.name} (Tam ${size}) adicionado à sacola`);
  };

  const handleUpdateQty = (productId: string, size: number, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (productId: string, size: number) => {
    setBagItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size)),
    );
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-black text-[#F7F7F8]">
      <ShowroomBackdrop />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Header
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          isSearchOpen={isSearchOpen}
          onToggleSearch={() => setIsSearchOpen((prev) => !prev)}
          bagCount={bagCount}
          onOpenBag={() => setIsBagOpen(true)}
        />

      <main className="flex-1">
        <Hero
          featuredProducts={featuredProducts}
          onSelectProduct={setActiveProduct}
          totalCount={PRODUCTS.length}
        />

        <div ref={catalogAnchorRef} className="scroll-mt-16 sm:scroll-mt-[72px]" aria-hidden="true" />

        <FilterBar
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          selectedBrand={selectedBrand}
          onBrandChange={handleBrandChange}
          selectedSize={selectedSize}
          onSizeChange={handleSizeChange}
          sortBy={sortBy}
          onSortChange={setSortBy}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          totalFiltered={filteredProducts.length}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={handleResetFilters}
        />

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="mb-5 flex items-center justify-between sm:hidden">
            <span className="text-xs tabular-nums text-[#8E8E9A]">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'modelo encontrado' : 'modelos encontrados'}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1 text-xs font-medium text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Limpar filtros</span>
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-[#202026] bg-[#0B0B0E] px-6 py-16 text-center">
              <p
                className="text-lg font-bold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Nenhum modelo encontrado com essa busca
              </p>
              <p className="mt-2 text-sm text-[#8E8E9B]">
                Tente buscar por outra marca, cor ou limpar os filtros ativos.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-6 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black hover:bg-[#E4E4E8]"
              >
                Ver todos os modelos ({PRODUCTS.length})
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={setActiveProduct}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <StoreFooter />
      </div>

      <ProductModal
        product={activeProduct}
        initialSize={selectedSize}
        onClose={() => setActiveProduct(null)}
        onAddToBag={handleAddToBag}
        onOpenBag={() => setIsBagOpen(true)}
      />

      <BagDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={bagItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
      />

      {/* Mobile floating bag shortcut when items exist */}
      {bagCount > 0 && !isBagOpen && !activeProduct && (
        <div className="fixed right-4 bottom-4 z-30 sm:hidden">
          <button
            type="button"
            onClick={() => setIsBagOpen(true)}
            className="inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-3 text-sm font-bold text-black shadow-[0_12px_32px_rgba(0,0,0,0.75)]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Ver sacola ({bagCount})</span>
          </button>
        </div>
      )}

      {/* Toast confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/25 bg-[#121216]/95 px-4 py-2.5 text-xs font-medium text-white shadow-xl backdrop-blur-md"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
