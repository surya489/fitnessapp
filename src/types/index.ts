export type Category = {
  id: string;
  name: string;
  icon: string;
  color: string;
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
  image: string;
  featured?: boolean;
};

export type Trainer = {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  image: string;
};

export type CartItem = {
  service: Service;
  quantity: number;
};
