import { useEffect, useState, useCallback, useRef } from 'react';
import { getProductById, Product } from '../../services/api-manager/api-services/ApiServices';

export const useProductDetail = (productId: number) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  const fetchProduct = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const data = await getProductById(productId, controller.signal);
      setProduct(data);
    } catch (err: any) {
      if (err?.name !== 'CanceledError') {
        setError(err?.message || 'Failed to load product');
      }
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    fetchProduct();
    return () => abortRef.current?.abort();
  }, [fetchProduct]);

  return { product, loading, error, refetch: fetchProduct };
};
