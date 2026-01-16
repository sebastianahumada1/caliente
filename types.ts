
export enum View {
  HOME = 'home',
  FLEET = 'fleet',
  EXPLORE = 'explore',
  PROFILE = 'profile'
}

export interface Yacht {
  id: string;
  name: string;
  model: string;
  price: number;
  guests: number;
  length: number;
  image: string;
  features: string[];
  status?: 'Popular' | 'Available Tonight';
}

export interface Experience {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  type: 'large' | 'small';
}
