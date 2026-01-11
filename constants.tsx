
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Royal Engraved Walther PPK',
    category: 'Gold Plated',
    price: 4500.00,
    rating: 5,
    image: 'https://images.squarespace-cdn.com/content/v1/5b9691ee12b13fd9302e1549/1536838445273-87BIYFCVKBHTB0FHR7OF/walther_ppk-4.jpg',
    tag: 'ROYAL',
    isCustomizable: true
  },
  {
    id: '2',
    name: 'Tactical Gold Handgun Elite',
    category: 'Gold Plated',
    price: 3200.00,
    rating: 5,
    image: 'https://www.goldplating.com/cdn/shop/articles/Gold_Plating_Guns_d51b97e1-7e66-497d-8e03-9c1e0ab3749d_grande.jpg?v=1542357332',
    tag: 'BEST SELLER',
    isCustomizable: true
  },
  {
    id: '3',
    name: 'Elite Gold Engraved Revolver',
    category: 'Masterpiece',
    price: 3800.00,
    rating: 5,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYsJt_l0JvZH3V-2FgOM0f5p39EXko7GMDjg&s',
    tag: 'ELITE'
  },
  {
    id: '4',
    name: 'G&G Limited Edition Gold AK-47',
    category: 'Rifles',
    price: 8500.00,
    rating: 5,
    image: 'https://www.defconairsoft.co.uk/wp-content/uploads/2018/11/GG-Limited-Edition-Gold-Plated-AK47-10.jpg',
    tag: 'ONE-OF-ONE'
  },
  {
    id: '5',
    name: 'Custom Gold Stribog SP9A1',
    category: 'Custom Builds',
    price: 2400.00,
    rating: 5,
    image: 'https://teegunvault.com/cdn/shop/files/image_862dfc7d-2a04-470d-b562-54e98b00abb9.png?v=1683145402',
    tag: 'CUSTOM',
    isCustomizable: true
  },
  {
    id: '6',
    name: '1000rds - 9mm OG Elite Hollow Points',
    category: 'Ammunition',
    price: 489.99,
    salePrice: 420.00,
    rating: 5,
    image: 'https://images.unsplash.com/photo-1595062584113-47ba1908fe65?auto=format&fit=crop&q=80&w=400',
    tag: 'BULK'
  }
];

export const CATEGORIES = [
  'Gold Plated', 'Masterpiece', 'Ammunition', 'Rifles', 'Handguns', 'Suppressors', 'Custom Builds'
];
