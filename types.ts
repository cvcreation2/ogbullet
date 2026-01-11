
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  salePrice?: number;
  rating: number;
  image: string;
  tag?: string;
  isCustomizable?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export enum Page {
  Home = 'HOME',
  Shop = 'SHOP',
  Customizer = 'GUN BUILDER',
  Bitcoin = 'BUY BITCOIN',
  HowToPay = 'HOW TO PAY',
  Contact = 'CONTACT'
}
