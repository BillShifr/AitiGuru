import { useMemo } from 'react';
import type { Product, SortConfig } from '../types';

interface UseProductSortProps {
  products: Product[];
  sortConfig: SortConfig;
  customOrder: number[] | null;
}

export const useProductSort = ({ products, sortConfig, customOrder }: UseProductSortProps) => {
  const sortedProducts = useMemo(() => {
    if (customOrder && customOrder.length === products.length) {
      const orderMap = new Map(customOrder.map((id, index) => [id, index]));
      return [...products].sort((a, b) => {
        const aIndex = orderMap.get(a.id) ?? Infinity;
        const bIndex = orderMap.get(b.id) ?? Infinity;
        return aIndex - bIndex;
      });
    }

    if (!sortConfig.key) return products;

    return [...products].sort((a, b) => {
      const aValue = a[sortConfig.key!];
      const bValue = b[sortConfig.key!];

      if (aValue === bValue) return 0;
      if (aValue === undefined) return 1;
      if (bValue === undefined) return -1;

      const comparison = aValue > bValue ? 1 : -1;
      return sortConfig.direction === 'asc' ? comparison : -comparison;
    });
  }, [products, sortConfig, customOrder]);

  return sortedProducts;
};
