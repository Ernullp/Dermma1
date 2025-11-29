import banner1 from '@assets/stock_images/beauty_sale_banner_p_40c02586.jpg';
import hero1 from '@assets/stock_images/woman_applying_lipst_df7f1c84.jpg';
import hero2 from '@assets/stock_images/luxury_skincare_prod_d6143b62.jpg';
import product1 from '@assets/stock_images/perfume_bottle_luxur_a7b6fe72.jpg';
import product2 from '@assets/stock_images/shampoo_bottle_beaut_d5166c11.jpg';
import product3 from '@assets/stock_images/luxury_skincare_prod_d6143b62.jpg';
import product4 from '@assets/stock_images/woman_applying_lipst_df7f1c84.jpg';

export interface Product {
  id: number;
  title: string;
  price: number;
  discountedPrice?: number;
  image: string;
  rating: number;
  category: string;
  isAmazing?: boolean;
}

export const banners = [
  { id: 1, image: hero1, title: 'جشنواره زیبایی', subtitle: 'تا ۵۰٪ تخفیف' },
  { id: 2, image: hero2, title: 'مراقبت از پوست', subtitle: 'بهترین برندها' },
];

export const products: Product[] = [
  {
    id: 1,
    title: 'عطر زنانه شنل مدل Coco Mademoiselle',
    price: 8500000,
    discountedPrice: 7200000,
    image: product1,
    rating: 4.8,
    category: 'عطر و ادکلن',
    isAmazing: true,
  },
  {
    id: 2,
    title: 'شامپو ضد ریزش مو آلpecin',
    price: 450000,
    discountedPrice: 380000,
    image: product2,
    rating: 4.5,
    category: 'مراقبت مو',
    isAmazing: true,
  },
  {
    id: 3,
    title: 'کرم ضد چروک لورآل',
    price: 680000,
    image: product3,
    rating: 4.2,
    category: 'مراقبت پوست',
  },
  {
    id: 4,
    title: 'رژ لب جامد مک مدل Matte',
    price: 950000,
    discountedPrice: 850000,
    image: product4,
    rating: 4.7,
    category: 'آرایشی',
    isAmazing: true,
  },
  {
    id: 5,
    title: 'ریمل حجم دهنده اسنس',
    price: 320000,
    image: hero1, // Reusing for variety
    rating: 4.3,
    category: 'آرایشی',
  },
  {
    id: 6,
    title: 'سرم ویتامین سی بالانس',
    price: 550000,
    discountedPrice: 490000,
    image: product3,
    rating: 4.6,
    category: 'مراقبت پوست',
    isAmazing: true,
  },
  {
    id: 7,
    title: 'پالت سایه چشم هدی بیوتی',
    price: 2100000,
    image: product4,
    rating: 4.9,
    category: 'آرایشی',
  },
  {
    id: 8,
    title: 'شامپو بدن داو',
    price: 120000,
    image: product2,
    rating: 4.4,
    category: 'بهداشتی',
  },
  {
    id: 9,
    title: 'کرم آبرسان نوتروژینا',
    price: 480000,
    discountedPrice: 420000,
    image: product3,
    rating: 4.7,
    category: 'مراقبت پوست',
    isAmazing: true,
  },
  {
    id: 10,
    title: 'ادکلن مردانه ساواج دیور',
    price: 9200000,
    image: product1,
    rating: 4.9,
    category: 'عطر و ادکلن',
  },
];

export const categories = [
  { id: 1, title: 'آرایشی', icon: 'Palette' },
  { id: 2, title: 'مراقبت پوست', icon: 'Sparkles' },
  { id: 3, title: 'مراقبت مو', icon: 'Scissors' },
  { id: 4, title: 'عطر و ادکلن', icon: 'SprayCan' }, // Lucide generic match
  { id: 5, title: 'بهداشت شخصی', icon: 'Heart' },
];
