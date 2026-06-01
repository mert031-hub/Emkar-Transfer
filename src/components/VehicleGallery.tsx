'use client';
import { useLang } from '@/context/LangContext';
import { GALLERY_IMAGES } from '@/lib/constants';

export default function VehicleGallery() {
  const { t } = useLang();

  return (
    <section id="galeri" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-amber-500 font-semibold text-sm uppercase tracking-wider">VIP Araç</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-4">{t.gallery.title}</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">{t.gallery.subtitle}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {GALLERY_IMAGES.map((img, i) => (
            <div key={i} className={`relative overflow-hidden rounded-2xl ${i === 0 ? 'col-span-2 md:col-span-1 row-span-2' : ''}`}>
              <div className={`${i === 0 ? 'h-64 md:h-full md:min-h-[420px]' : 'h-48 md:h-56'}`}>
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent opacity-0 hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
