export enum Screen {
  Splash = 'SPLASH',
  Videos = 'VIDEOS',
  Brands = 'BRANDS',
  Shop = 'SHOP',
  Exclusives = 'EXCLUSIVES',
  Events = 'EVENTS',
  LiveExperience = 'LIVE_EXPERIENCE',
  OnDemandPlayer = 'ON_DEMAND_PLAYER',
  BrandDetail = 'BRAND_DETAIL',
  Campaign = 'CAMPAIGN',
  Checkout = 'CHECKOUT',
  UserDashboard = 'USER_DASHBOARD',
  BrandDashboard = 'BRAND_DASHBOARD',
  SystemDashboard = 'SYSTEM_DASHBOARD',
  UserAppUsage = 'USER_APP_USAGE',
  EventDetail = 'EVENT_DETAIL',
  ExclusiveDetail = 'EXCLUSIVE_DETAIL',
  UserProfile = 'USER_PROFILE',
  LoginSignUp = 'LOGIN_SIGNUP',
  SignUp = 'SIGNUP',
  ActiveOrders = 'ACTIVE_ORDERS',
  AllOrders = 'ALL_ORDERS',
}

export interface View {
  screen: Screen;
  params?: Record<string, any>;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  description: string;
  variants?: { name: string; price: number }[];
  category?: string;
  disabled?: boolean;
}

export interface LiveVideo {
  id: string;
  title: string;
  lounge: string;
  products: Product[];
  imageUrl?: string;
  videoUrl?: string;
}

export interface OnDemandVideo {
  id: string;
  title: string;
  videoUrl?: string;
  description: string;
  thumbnail: string;
  products: Product[];
  category: string;
  disabled?: boolean;
}

export interface BrandSection {
  type: 'header' | 'image' | 'video' | 'text' | 'product-cta';
  title?: string;
  subtitle?: string;
  imageUrl?: string;
  localImage?: any; // For local require() images
  caption?: string;
  videoUrl?: string;
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  localLogo?: any; // For local require() logos
  disabled?: boolean;
  // Custom brand page fields
  heroImage?: string;
  localHeroImage?: any; // For local require() hero images
  description?: string;
  redirectToBrand?: string; // For brands that should redirect to another brand page
  sections?: BrandSection[];
  featuredProductId?: string;
}

export interface Campaign {
  id: string;
  name: string;
  brand: string;
  thumbnail: string;
  product: Product;
  category: string;
  campaignImages: string[];
  productImages: string[];
}

export interface Exclusive {
  id: string;
  name: string;
  image: string;
  price?: number;
  priceDisplay: string;
  provenance: string;
  disabled?: boolean;
}

export interface Event {
  id: string;
  name: string;
  date: string;
  location: string;
  description: string;
  inclusions: string[];
  image: string;
  disabled?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  variant?: { name: string; price: number };
}

export interface Message {
  id: string;
  subject: string;
  body: string;
  from: string;
  timestamp: string;
  read: boolean;
}

export interface UserPreferences {
  departureCities: string[];
  destinationCities: string[];
  preferredHotels: string[];
  preferredAirlines: string[];
  dietaryPreferences: string;
  dietaryRestrictions: string;
  medicalContact: string;
  medicalInfo: string;
  platform: 'Apple' | 'Android' | 'Both' | '';
  primaryLanguage: string;
  secondaryLanguage: string;
  favoriteBrands: string[];
  interests: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  address: string;
  gender: string;
  age: number | '';
  country: string;
  avatar: string;
  membershipTier: 'Gold' | 'Platinum' | 'Noir';
  videosWatched: { video_id: string; title: string; watched_at: string }[];
  brandsVisited: string[];
  cartItems: CartItem[];
  purchases: { sku: string; price: number; purchased_at: string }[];
  favorites: Product[];
  preferences: UserPreferences;
  paymentMethod: {
    cardNumber: string;
    expiryDate: string;
    cvv: string;
    zipCode: string;
  };
  hasAcceptedPrivacy: boolean;
  messages: Message[];
}

export interface BrandMetric {
  brand: string;
  site_views: number;
  video_views: number;
  plp_visits: number;
  in_lounge_visits: number;
  outside_app_visits: number;
}

export interface SystemMetric {
  realtime_users: number;
  hourly_users: number[];
  daily_users: number[];
  monthly_users: number[];
}

// Navigation types
export type RootStackParamList = {
  Splash: undefined;
  MainTabs: undefined;
  LiveExperience: { loungeId: string };
  OnDemandPlayer: { videoId: string };
  BrandDetail: { brandId: string };
  Campaign: { campaignId: string };
  Checkout: undefined;
  UserDashboard: { tab?: string };
  BrandDashboard: undefined;
  SystemDashboard: undefined;
  UserAppUsage: undefined;
  EventDetail: { eventId: string };
  ExclusiveDetail: { exclusiveId: string };
  UserProfile: undefined;
  LoginSignUp: undefined;
  SignUp: undefined;
  ActiveOrders: undefined;
  AllOrders: undefined;
};

export type MainTabParamList = {
  Videos: undefined;
  Brands: undefined;
  Shop: undefined;
  Exclusives: undefined;
  Events: undefined;
};
