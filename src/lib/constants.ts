export const PHONE_NUMBER = '905354827999';
export const PHONE_DISPLAY = '0535 482 79 99';
export const WHATSAPP_BASE = `https://wa.me/${PHONE_NUMBER}`;
export const INSTAGRAM = 'alanya_vip_transfer';
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM}`;
export const ADDRESS = 'Mahmutlar, Yangılı Cd. No:19, 07450 Alanya/Antalya';

export function whatsappLink(message: string): string {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

export const ROUTES = [
  { id: 'kundu-lara', dest: 'Kundu / Lara', destEn: 'Kundu / Lara', destRu: 'Кунду / Лара', destDe: 'Kundu / Lara' },
  { id: 'belek', dest: 'Belek', destEn: 'Belek', destRu: 'Белек', destDe: 'Belek' },
  { id: 'side', dest: 'Side', destEn: 'Side', destRu: 'Сиде', destDe: 'Side' },
  { id: 'okurcalar', dest: 'Okurcalar', destEn: 'Okurcalar', destRu: 'Окурджалар', destDe: 'Okurcalar' },
  { id: 'avsallar-konakli', dest: 'Avsallar / Konaklı', destEn: 'Avsallar / Konakli', destRu: 'Авсаллар / Конаклы', destDe: 'Avsallar / Konakli' },
  { id: 'alanya', dest: 'Alanya', destEn: 'Alanya', destRu: 'Аланья', destDe: 'Alanya' },
  { id: 'oba-tosmur-kestel', dest: 'Oba / Tosmur / Kestel', destEn: 'Oba / Tosmur / Kestel', destRu: 'Оба / Тосмур / Кестел', destDe: 'Oba / Tosmur / Kestel' },
  { id: 'mahmutlar-kargicak', dest: 'Mahmutlar / Kargıcak', destEn: 'Mahmutlar / Kargicak', destRu: 'Махмутлар / Каргыджак', destDe: 'Mahmutlar / Kargicak' },
  { id: 'kemer-goynuk', dest: 'Kemer / Göynük', destEn: 'Kemer / Goynuk', destRu: 'Кемер / Гёйнюк', destDe: 'Kemer / Göynük' },
  { id: 'tekirova-ovacik-kiris-camyuva', dest: 'Tekirova / Ovacık / Kiriş / Çamyuva', destEn: 'Tekirova / Ovacik / Kiris / Camyuva', destRu: 'Текирова / Овачык / Кириш / Чамюва', destDe: 'Tekirova / Ovacik / Kiriş / Çamyuva' },
  { id: 'adrasan', dest: 'Adrasan', destEn: 'Adrasan', destRu: 'Адрасан', destDe: 'Adrasan' },
  { id: 'kumluca', dest: 'Kumluca', destEn: 'Kumluca', destRu: 'Кумлуджа', destDe: 'Kumluca' },
];

export const GALLERY_IMAGES = [
  { src: '/images/Siyaharac.jpg', alt: 'Emkar VIP Transfer Aracı' },
  { src: '/images/625108474_18105993073682379_5065587541971134936_n.jpg', alt: 'Emkar VIP Transfer' },
  { src: '/images/Emkar vip TRANSFER.jpg', alt: 'Emkar VIP Transfer Hizmeti' },
  { src: '/images/Aracici1.jpg', alt: 'Araç İç Görünüm' },
  { src: '/images/araici2.jpg', alt: 'Araç İç Görünüm 2' },
  { src: '/images/aracbagaj.jpg', alt: 'Araç Bagaj' },
];
