export type Category = {
  id: string;
  name: string;
  icon: string;
  color: string;
  image?: number;
};

export type Service = {
  id: string;
  name: string;
  category: string;
  location: string;
  distance: string;
  rating: number;
  reviews: number;
  price: number;
  image: number;
  featured?: boolean;
};

export type Trainer = {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  image: number;
};

export type CartItem = {
  service: Service;
  quantity: number;
};
