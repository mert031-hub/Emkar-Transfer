'use client';
import { useLang } from '@/context/LangContext';

const reviews = [
  {
    name: 'Aslı',
    rating: 5,
    text: 'Gerçekten harika bir deneyimdi! Baştan sona her şey çok düzenli ve profesyoneldi. İlgi ve güler yüz için teşekkür ederim. Kesinlikle tekrar tercih edeceğim.',
    source: 'Google',
    time: '3 ay önce',
  },
  {
    name: 'Ender Konuk',
    rating: 5,
    text: "Alanya'da turizm işlerimiz olduğunda Emkar turizm ile çalışıyoruz. Çünkü hizmetlerinden çok memnunuz. Güler yüzlü, ilgili ve ikramlarıyla her şeyi ile mükemmel.",
    source: 'Google',
    time: '1 yıl önce',
  },
  {
    name: 'Yandex Kullanıcısı',
    rating: 4,
    text: 'Profesyonel ve dakik hizmet. Alanya bölgesinde VIP transfer ihtiyacınız için kesinlikle tavsiye ederim.',
    source: 'Yandex',
    time: '7 yıl önce',
  },
];

export default function ReviewsSection() {
  const { t } = useLang();

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-amber-500 font-semibold text-sm uppercase tracking-wider">Yorumlar</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 mb-4">{t.reviews.title}</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">{t.reviews.subtitle}</p>
          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="flex items-center gap-1">
              {[1,2,3,4].map(s => <svg key={s} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>)}
              <span className="text-slate-700 font-semibold ml-1">Google 3.8</span>
            </div>
            <span className="text-slate-300">·</span>
            <div className="flex items-center gap-1">
              {[1,2,3,4].map(s => <svg key={s} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>)}
              <span className="text-slate-700 font-semibold ml-1">Yandex 4.0</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div key={i} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                ))}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">&ldquo;{review.text}&rdquo;</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-900 font-semibold text-sm">{review.name}</p>
                  <p className="text-slate-400 text-xs">{review.time}</p>
                </div>
                <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">{review.source}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
