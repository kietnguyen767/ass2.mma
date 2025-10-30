import { useEffect, useState } from 'react';
import { Product, productAPI } from '../services/api';

interface UseProductsReturn {
  products: Product[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  loadMore: () => void;
  refresh: () => void;
}

export const useProducts = (): UseProductsReturn => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);

  const ITEMS_PER_PAGE = 10;

  const fetchProducts = async (pageNum: number, append: boolean = false) => {
    try {
      setLoading(true);
      setError(null);

      const allProducts = await productAPI.getAllProducts();
      const startIndex = (pageNum - 1) * ITEMS_PER_PAGE;
      const endIndex = startIndex + ITEMS_PER_PAGE;
      const paginatedProducts = allProducts.slice(startIndex, endIndex);

      if (append) {
        setProducts((prev) => [...prev, ...paginatedProducts]);
      } else {
        setProducts(paginatedProducts);
      }

      setHasMore(endIndex < allProducts.length);
    } catch (err) {
      setError('Failed to fetch products. Please try again.');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(1);
  }, []);

  const loadMore = () => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchProducts(nextPage, true);
    }
  };

  const refresh = () => {
    setPage(1);
    setHasMore(true);
    fetchProducts(1, false);
  };

  return {
    products,
    loading,
    error,
    hasMore,
    loadMore,
    refresh,
  };
};