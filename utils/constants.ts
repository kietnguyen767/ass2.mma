// API Configuration
export const API_BASE_URL = 'https://fakestoreapi.com';

// Pagination
export const ITEMS_PER_PAGE = 10;

// Colors
export const COLORS = {
  primary: '#FF6B6B',
  secondary: '#4ECDC4',
  background: '#F7F7F7',
  white: '#FFFFFF',
  text: '#2D3436',
  textLight: '#636E72',
  border: '#DFE6E9',
  error: '#D63031',
  success: '#00B894',
  warning: '#FDCB6E',
  cardBg: '#FFFFFF',
};

// Spacing
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

// Font Sizes
export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 24,
  xxl: 32,
};

// Categories
export const CATEGORIES = [
  'all',
  "men's clothing",
  "women's clothing",
  'jewelery',
  'electronics',
] as const;

export type Category = typeof CATEGORIES[number];