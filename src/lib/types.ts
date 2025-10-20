export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  stock: number;
}

export interface CartItem {
  id: string;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: (Product & { quantity: number })[];
  total: number;
  shippingAddress: {
    name: string;
    address: string;
    city: string;
    state: string;
    zip: string;
  };
  orderDate: string;
  status: 'Pending' | 'Shipped' | 'Delivered';
}
