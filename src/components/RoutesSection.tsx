'use client';
import { useLang } from '@/context/LangContext';
import { ROUTES } from '@/lib/constants';
import RouteCard from './RouteCard';

export default function RoutesSection() {
  const { t, locale } = useLang();

  return (
    <section id="rotalar" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-amber-500 font-semibold text-sm uppercase tracking-wider">Transfer</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 mb-4">{t.routes.title}</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">{t.routes.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {ROUTES.map((route) => {
            const destLocale = locale === 'en' ? route.destEn : locale === 'ru' ? route.destRu : locale === 'de' ? route.destDe : route.dest;
            return (
              <RouteCard
                key={route.id}
                id={route.id}
                dest={route.dest}
                destLocale={destLocale}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
