export const brands = [
  {
    name: 'Adidas',
    image: require('@/assets/images/home/brand-adidas.png'),
    frame: { width: '63.33%', height: '42.22%', left: '18.33%', top: '28.89%' },
  },
  {
    name: 'Nike',
    image: require('@/assets/images/home/brand-nike.png'),
    frame: { width: '55.56%', height: '20%', left: '22.22%', top: '40%' },
  },
  {
    name: 'New Balance',
    image: require('@/assets/images/home/brand-new-balance.png'),
    frame: { width: '66.67%', height: '32.22%', left: '16.67%', top: '33.89%' },
  },
  {
    name: 'Convers',
    image: require('@/assets/images/home/brand-convers.png'),
    frame: { width: '53.33%', height: '45.33%', left: '23.33%', top: '27.33%' },
  },
  {
    name: 'Vans',
    image: require('@/assets/images/home/brand-vans.png'),
    frame: { width: '73.33%', height: '27.87%', left: '13.33%', top: '36.07%' },
  },
  {
    name: 'Piero',
    image: require('@/assets/images/home/brand-piero.png'),
    frame: { width: '100%', height: '100%', left: '0%', top: '0%' },
  },
] as const;

export const products = [
  {
    id: 'spencer',
    brand: 'Piero',
    name: 'Spencer Men’s Sneakers',
    price: '$149,00',
    image: require('@/assets/images/home/product-spencer.png'),
    saved: false,
  },
  {
    id: 'nb370',
    brand: 'New balance',
    name: 'New Balance 370 Grey',
    price: '$169,00',
    image: require('@/assets/images/home/product-nb370.png'),
    saved: true,
  },
  {
    id: 'vans',
    brand: 'Vans',
    name: 'Vans Knu Skool',
    price: '$129,00',
    image: require('@/assets/images/home/product-vans.png'),
    saved: false,
  },
  {
    id: 'piero',
    brand: 'Piero',
    name: 'Piero Sneakers Shoes',
    price: '$99,00',
    image: require('@/assets/images/home/product-piero.png'),
    saved: false,
  },
] as const;

export type SavedAddress = {
  id: string;
  label: string;
  name: string;
  phone: string;
  detail: string;
};

export const savedAddresses: SavedAddress[] = [
  {
    id: 'house',
    label: 'House',
    name: 'Kusine',
    phone: '+62 891 7349 0139',
    detail:
      'Jl. Borobudur III, Griya Shanta Inside HH, No. 938109, Soekarno Hatta, Malang, Jawa Timur',
  },
  {
    id: 'kost',
    label: 'Kost',
    name: 'Kusine',
    phone: '+62 891 7349 0139',
    detail:
      'Jl. Kumis Kucing Blok A, Lowokwaru, No. 81830, Soekarno Hatta, Malang, Jawa Timur',
  },
  {
    id: 'office',
    label: 'Office',
    name: 'Kusine',
    phone: '+62 891 7349 0139',
    detail:
      'Jl. Kumis Kucing Blok A, Lowokwaru, No. 81830, Soekarno Hatta, Malang, Jawa Timur',
  },
];

export const recentAddresses = [
  {
    id: 'soekarno',
    title: 'Jl. Soekarno Hatta',
    detail:
      'Jl. Borobudur III, Griya Shanta Inside HH, No. 938109, Soekarno Hatta, Malang, Jawa Timur',
  },
  {
    id: 'rajawali',
    title: 'Jl. Rajawali I',
    detail:
      'Jl. Borobudur III, Griya Shanta Inside HH, No. 938109, Soekarno Hatta, Malang, Jawa Timur',
  },
] as const;

export type CartItem = {
  id: string;
  brand: string;
  name: string;
  color: string;
  size: string;
  unitPrice: number;
  qty: number;
  image: number;
};

export const initialCartItems: CartItem[] = [
  {
    id: 'piero',
    brand: 'Piero',
    name: 'Piero Sneakers Shoes',
    color: 'Greys',
    size: '42',
    unitPrice: 99,
    qty: 1,
    image: require('@/assets/images/cart/item-piero.png'),
  },
  {
    id: 'spencer',
    brand: 'Piero',
    name: 'Spencer Men’s Sneakers',
    color: 'Brown',
    size: '42',
    unitPrice: 149,
    qty: 3,
    image: require('@/assets/images/cart/item-spencer.png'),
  },
  {
    id: 'nb237',
    brand: 'New balance',
    name: 'New Balance 237 Men’s',
    color: 'Brown',
    size: '42',
    unitPrice: 126,
    qty: 1,
    image: require('@/assets/images/cart/item-nb237.png'),
  },
  {
    id: 'vans',
    brand: 'Vans',
    name: 'Vans Knu Skool',
    color: 'Army',
    size: '42',
    unitPrice: 129,
    qty: 1,
    image: require('@/assets/images/cart/item-vans.png'),
  },
];

export function formatMoney(amount: number) {
  return `$${amount.toFixed(2).replace('.', ',')}`;
}
