/**
 * Format price to USD currency
 */
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
};

/**
 * Calculate total price with quantity
 */
export const calculateTotal = (price: number, quantity: number): number => {
  return price * quantity;
};

/**
 * Calculate tax (example: 10%)
 */
export const calculateTax = (subtotal: number, taxRate: number = 0.1): number => {
  return subtotal * taxRate;
};

/**
 * Format rating to 1 decimal place
 */
export const formatRating = (rating: number): string => {
  return rating.toFixed(1);
};