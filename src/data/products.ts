import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'لپ‌تاپ گیمینگ',
    price: 180000000,
    description: 'لپ‌تاپ قدرتمند گیمینگ با پردازنده نسل جدید، کارت گرافیک مخصوص بازی، 16 گیگابایت رم و 512 گیگابایت حافظه SSD. مناسب برای بازی‌های سنگین و کارهای گرافیکی.',
            image: new URL('../assets/laptop.png', import.meta.url).href

  },
  {
    id: '2',
    name: 'گوشی هوشمند',
    price: 116000000,
    description: 'گوشی هوشمند با دوربین پیشرفته 108 مگاپیکسل، باتری 5000 میلی‌آمپر ساعت، 8 گیگابایت رم و 256 گیگابایت حافظه داخلی. طراحی زیبا و کارایی بالا.',
            image: new URL('../assets/phone.png', import.meta.url).href

  },
  {
    id: '3',
    name: 'هدفون بی‌سیم',
    price: 3500000,
    description: 'هدفون بی‌سیم با کیفیت صدای فوق‌العاده، باتری 30 ساعته، قابلیت حذف نویز فعال و طراحی راحت برای استفاده طولانی مدت.',
            image: new URL('../assets/head phone.png', import.meta.url).href

  },
  {
    id: '4',
    name: 'ساعت هوشمند',
    price: 42000000,
    description: 'ساعت هوشمند با امکان پایش سلامت، GPS، مقاوم در برابر آب، باتری 7 روزه و صفحه نمایش رنگی AMOLED با وضوح بالا.',
            image: new URL('../assets/apple witch.png', import.meta.url).href

  },
  {
    id: '5',
    name: 'دوربین دیجیتال',
    price: 250000000,
    description: 'دوربین دیجیتال حرفه‌ای با سنسور 24 مگاپیکسل، قابلیت فیلم‌برداری 4K، لنز تله‌فوتو و امکانات پیشرفته برای عکاسان حرفه‌ای.',
            image: new URL('../assets/camera.png', import.meta.url).href

  },
  {
    id: '6',
    name: 'تبلت',
    price: 50000000,
    description: 'تبلت با صفحه نمایش 11 اینچی Retina، پردازنده قدرتمند، 6 گیگابایت رم، 128 گیگابایت حافظه و قابلیت استفاده از قلم دیجیتال.',
            image: new URL('../assets/tablet.png', import.meta.url).href
  }
];