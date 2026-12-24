import { ArrowUpRight, Instagram, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';

export function StoreFooter() {
  return (
    <footer className="border-t border-[#1E1E24] bg-black/45 backdrop-blur-[2px]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/logo-swerv.png"
                alt="Logo SWERV"
                className="h-12 w-12 rounded-md object-contain"
              />
              <div>
                <span
                  className="block text-xl font-extrabold tracking-[0.18em] text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  SWERV
                </span>
                <span className="text-xs text-[#8E8E9A]">
                  Calçados Masculinos
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9C9CA8]">
              {STORE_CONFIG.slogan} Atendimento presencial no nosso showroom e reserva rápida pelo WhatsApp.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white">Loja física</h3>
            <p className="mt-2.5 text-sm text-[#A5A5B2]">{STORE_CONFIG.address}</p>
            <p className="text-sm text-[#A5A5B2]">{STORE_CONFIG.cityState}</p>
            <a
              href={STORE_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white underline-offset-4 hover:underline"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Abrir no Google Maps</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white">Contato e redes</h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <a
                href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-[#E4E4E8]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{STORE_CONFIG.whatsappDisplay}</span>
              </a>
              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#26262F] bg-[#0E0E12] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-white/50"
              >
                <Instagram className="h-4 w-4" />
                <span>{STORE_CONFIG.instagramHandle}</span>
              </a>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-[#8C8C98]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#B4B4C0]" />
              <span>{STORE_CONFIG.paymentNote}</span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#18181E] pt-6 text-xs text-[#6F6F7B] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} SWERV. Todos os direitos reservados.</p>
          <p>{STORE_CONFIG.cityState}</p>
        </div>
      </div>
    </footer>
  );
}
