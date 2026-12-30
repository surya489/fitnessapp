import type { ComponentProps } from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export type ExploreCategory = {
  id: string;
  title: string;
  icon: ComponentProps<typeof MaterialCommunityIcons>['name'];
  image: number;
};

export type ExploreBanner = {
  id: string;
  title: string;
  image: number;
};

export type TopService = {
  id: string;
  title: string;
  image: number;
};

export type MarketplaceListing = {
  id: string;
  name: string;
  description: string;
  location: string;
  rating: number;
  price: number;
  priceUnit: string;
  image: number;
};

export const exploreCategories: ExploreCategory[] = [
  { id: 'fitness', title: 'Fitness', icon: 'dumbbell', image: require('../../assets/categories/fitness.png') },
  { id: 'healthcare', title: 'Healthcare', icon: 'stethoscope', image: require('../../assets/categories/healthcare.png') },
  { id: 'education', title: 'Education', icon: 'school', image: require('../../assets/categories/education.png') },
  { id: 'sports', title: 'Sports', icon: 'basketball', image: require('../../assets/categories/sports.png') },
  { id: 'shop', title: 'Shop - B2B', icon: 'shopping', image: require('../../assets/categories/shop.png') },
];

export const exploreBanners: ExploreBanner[] = [
  {
    id: 'all-levels',
    title: 'PLANS FOR EVERY FITNESS LEVEL',
    image: require('../../assets/app/gym.jpg'),
  },
  {
    id: 'find-your-flow',
    title: 'FIND YOUR FLOW, FIND YOUR STRONG',
    image: require('../../assets/app/yoga.jpg'),
  },
  {
    id: 'train-together',
    title: 'MAKE YOUR NEXT MOVE COUNT',
    image: require('../../assets/app/crossfit.jpg'),
  },
];

export const topServices: TopService[] = [
  {
    id: 'gym',
    title: 'Gym / Fitness Centre',
    image: require('../../assets/app/gym.jpg'),
  },
  {
    id: 'yoga',
    title: 'Yoga',
    image: require('../../assets/app/yoga.jpg'),
  },
  {
    id: 'zumba',
    title: 'Zumba',
    image: require('../../assets/app/zumba.jpg'),
  },
  {
    id: 'crossfit',
    title: 'CrossFit',
    image: require('../../assets/app/crossfit.jpg'),
  },
  {
    id: 'pilates',
    title: 'Pilates',
    image: require('../../assets/app/zumba.jpg'),
  },
];

export const worldwideFitness: (TopService & { serviceId: string })[] = [
  {
    id: 'world-gym',
    title: 'Gym / Fitness Centre',
    image: require('../../assets/app/gym.jpg'),
    serviceId: 'core-club',
  },
  {
    id: 'world-yoga',
    title: 'Yoga Studio',
    image: require('../../assets/app/yoga.jpg'),
    serviceId: 'pulse-yoga',
  },
];

export const nearbyStudios: MarketplaceListing[] = [
  {
    id: 'core-club',
    name: 'Core Training Club',
    description: 'Strength, cardio & group classes',
    location: 'West Coimbatore, Tamil Nadu',
    rating: 4.9,
    price: 399,
    priceUnit: 'session',
    image: require('../../assets/app/gym.jpg'),
  },
  {
    id: 'pulse-yoga',
    name: 'Pulse Yoga Studio',
    description: 'Mindful movement for every body',
    location: 'R.S. Puram, Coimbatore',
    rating: 4.8,
    price: 299,
    priceUnit: 'class',
    image: require('../../assets/app/yoga.jpg'),
  },
  {
    id: 'fight-form',
    name: 'Fight Form Boxing',
    description: 'Boxing and conditioning studio',
    location: 'Race Course, Coimbatore',
    rating: 4.7,
    price: 349,
    priceUnit: 'session',
    image: require('../../assets/app/boxing.jpg'),
  },
];

export const doorstepTrainers: MarketplaceListing[] = [
  {
    id: 'trainer-maya',
    name: 'Lakshmi',
    description: 'Certified yoga & mobility coach',
    location: 'Saibaba Colony, Coimbatore',
    rating: 4.9,
    price: 799,
    priceUnit: 'session',
    image: require('../../assets/app/lakshmi.jpg'),
  },
  {
    id: 'trainer-leo',
    name: 'Ram',
    description: 'Strength and conditioning coach',
    location: 'Peelamedu, Coimbatore',
    rating: 4.8,
    price: 899,
    priceUnit: 'session',
    image: require('../../assets/app/ram.jpg'),
  },
  {
    id: 'trainer-ava',
    name: 'Saira',
    description: 'Boxing coach, all levels welcome',
    location: 'Gandhipuram, Coimbatore',
    rating: 4.9,
    price: 749,
    priceUnit: 'session',
    image: require('../../assets/app/saira.jpg'),
  },
];

export const yogaStudios: MarketplaceListing[] = [
  {
    id: 'yoga-lotus',
    name: 'Lotus House Yoga',
    description: 'A calm space to reset and recharge',
    location: 'R.S. Puram, Coimbatore',
    rating: 4.9,
    price: 299,
    priceUnit: 'class',
    image: require('../../assets/app/yoga-lotus.jpg'),
  },
  {
    id: 'yoga-breathe',
    name: 'Breathe Yoga Co.',
    description: 'Vinyasa, restorative & prenatal',
    location: 'Vadavalli, Coimbatore',
    rating: 4.8,
    price: 349,
    priceUnit: 'class',
    image: require('../../assets/app/yoga-breathe.jpg'),
  },
  {
    id: 'yoga-still',
    name: 'Still Studio',
    description: 'Small-group classes, big calm',
    location: 'Race Course, Coimbatore',
    rating: 4.7,
    price: 325,
    priceUnit: 'class',
    image: require('../../assets/app/yoga-still.jpg'),
  },
];

export const onlineTrainers: MarketplaceListing[] = [
  {
    id: 'online-ravi',
    name: 'Surya',
    description: 'Personal strength coach',
    location: 'Online - Coimbatore',
    rating: 4.9,
    price: 599,
    priceUnit: 'session',
    image: require('../../assets/app/surya.jpg'),
  },
  {
    id: 'online-nina',
    name: 'Anish',
    description: 'Pilates & mobility specialist',
    location: 'Online - Coimbatore',
    rating: 4.8,
    price: 549,
    priceUnit: 'session',
    image: require('../../assets/app/anish.jpg'),
  },
  {
    id: 'online-jay',
    name: 'Ranjith',
    description: 'Run coaching, made personal',
    location: 'Online - Coimbatore',
    rating: 4.8,
    price: 499,
    priceUnit: 'session',
    image: require('../../assets/app/ranjith.jpg'),
  },
];

export const meetOurTrainers: MarketplaceListing[] = [
  {
    id: 'trainer-vishnu',
    name: 'Surya',
    description: 'Personal trainer',
    location: 'Tatabad, Coimbatore',
    rating: 4.8,
    price: 499,
    priceUnit: 'session',
    image: require('../../assets/app/surya.jpg'),
  },
  {
    id: 'trainer-ridhi',
    name: 'Lakshmi',
    description: 'Fitness & strength coach',
    location: 'Red Fields, Coimbatore',
    rating: 4.8,
    price: 529,
    priceUnit: 'session',
    image: require('../../assets/app/lakshmi.jpg'),
  },
];

export const zumbaStudios: MarketplaceListing[] = [
  {
    id: 'zumba-gravity',
    name: 'Gravity Fitness Gym',
    description: 'Dance cardio and Zumba classes',
    location: 'Gandhipuram, Coimbatore',
    rating: 4.8,
    price: 299,
    priceUnit: 'class',
    image: require('../../assets/app/zumba.jpg'),
  },
  {
    id: 'zumba-rhythm',
    name: 'Rhythm Dance Studio',
    description: 'High-energy Zumba and dance',
    location: 'Saibaba Colony, Coimbatore',
    rating: 4.7,
    price: 249,
    priceUnit: 'class',
    image: require('../../assets/app/yoga.jpg'),
  },
];
