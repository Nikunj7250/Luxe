import { useEffect, useState, useCallback, useRef } from 'react';
import { getProducts, Product } from '../../services/api-manager/api-services/ApiServices';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  const fetchProducts = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const data = await getProducts(controller.signal);
      setProducts(data);
    } catch (err: any) {
      if (err?.name !== 'CanceledError') {
        setError(err?.message || 'Failed to load products');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
    return () => abortRef.current?.abort();
  }, [fetchProducts]);

  return { products, loading, error, refetch: fetchProducts };
};
