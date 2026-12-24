import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import type { Product } from '../types/catalog';
import { formatInstallment, formatPrice } from '../utils/format';
import { SwervLogo3D } from './SwervLogo3D';

interface HeroProps {
  featuredProducts: Product[];
  onSelectProduct: (product: Product) => void;
  totalCount: number;
}

export function Hero({ featuredProducts, onSelectProduct, totalCount }: HeroProps) {
  return (
    <section
      id="topo"
      className="relative overflow-hidden border-b border-[#1D1D22] bg-transparent"
    >
      {/* Subtle vertical fade blending hero seamlessly over the animated hex LED backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/75"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 sm:pt-12 sm:pb-14 lg:px-8 lg:pt-16 lg:pb-16">
        {/* Main Opening Split: Editorial Copy + Interactive 3D SWERV Emblem */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* 3D Logo Stage — appears first on mobile for instant impact, right column on desktop */}
          <div className="order-first lg:order-last lg:col-span-6">
            <div className="relative mx-auto max-w-md lg:ml-auto lg:max-w-[500px]">
              {/* Architectural corner ticks */}
              <div
                className="pointer-events-none absolute -top-1.5 -left-1.5 z-10 h-5 w-5 border-t border-l border-white/40"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-1.5 -bottom-1.5 z-10 h-5 w-5 border-r border-b border-white/40"
                aria-hidden="true"
              />

              <SwervLogo3D className="h-[300px] w-full overflow-hidden rounded-2xl border border-[#22222A] bg-[#050507]/85 sm:h-[380px] lg:h-[430px]" />
            </div>
          </div>

          {/* Left: Editorial Brand Presence */}
          <div className="lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#26262E] bg-[#0B0B0E]/90 px-3.5 py-1.5 text-xs text-[#C7C7D0]">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              <span>Showroom físico em {STORE_CONFIG.cityState}</span>
            </div>

            <h1
              className="text-4xl leading-[1.03] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.55rem]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {STORE_CONFIG.slogan}
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#A3A3AE] sm:text-lg">
              {STORE_CONFIG.subtitle} Escolha seus pares no catálogo, selecione a numeração e envie a sacola pronta direto no nosso WhatsApp.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#catalogo"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-[#E4E4E8]"
              >
                <span>Explorar catálogo ({totalCount})</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href={STORE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#2C2C34] bg-[#0B0B0E] px-5 py-3.5 text-sm font-medium text-[#E8E8ED] transition-colors hover:border-white/50 hover:text-white"
              >
                <MapPin className="h-4 w-4 text-[#9A9AA6]" />
                <span>Visitar a loja</span>
              </a>
            </div>

            <dl className="mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-[#1E1E24] pt-6">
              <div>
                <dt className="text-xs text-[#7E7E8A]">Modelos ativos</dt>
                <dd
                  className="mt-1 text-xl font-bold tabular-nums text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {totalCount}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#7E7E8A]">Numeração</dt>
                <dd
                  className="mt-1 text-xl font-bold tabular-nums text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  38–43
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#7E7E8A]">Atendimento</dt>
                <dd
                  className="mt-1 text-xl font-bold text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  WhatsApp
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Featured Showroom Shelf */}
        {featuredProducts.length > 0 && (
          <div className="mt-12 border-t border-[#1C1C22] pt-8">
            <div className="mb-4 flex items-center justify-between">
              <h2
                className="text-sm font-bold text-white sm:text-base"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Destaques do showroom
              </h2>
              <a
                href="#catalogo"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#A3A3B0] transition-colors hover:text-white"
              >
                <span>Ver todos</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {featuredProducts.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectProduct(item)}
                  className="group relative flex items-center gap-3 overflow-hidden rounded-xl border border-[#1E1E24] bg-[#0B0B0E]/90 p-2.5 text-left transition-colors hover:border-[#464652] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <div className="h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-black sm:h-[72px] sm:w-16">
                    <img
                      src={item.images[0]}
                      alt={`${item.brand} ${item.name}`}
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block text-[11px] font-medium text-[#8C8C98]">
                      {item.brand}
                    </span>
                    <span
                      className="mt-0.5 block truncate text-xs font-bold text-white sm:text-sm"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {item.name}
                    </span>
                    <span className="mt-1 block text-xs font-bold tabular-nums text-white">
                      {typeof item.cashPrice === 'number'
                        ? `${formatPrice(item.cashPrice)} à vista`
                        : formatPrice(item.cardPrice)}
                    </span>
                    {typeof item.cardPrice === 'number' && (
                      <span className="block text-[10px] tabular-nums text-[#8B8B98]">
                        até {formatInstallment(item.cardPrice)}
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
