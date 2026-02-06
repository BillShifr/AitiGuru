import { create } from 'zustand';
import type { Product, SortConfig, ColumnWidths } from '../types';
import type { FilterOptions } from '../components/Products/ProductTable';

interface ProductsState {
  products: Product[];
  filteredProducts: Product[];
  loading: boolean;
  sortConfig: SortConfig;
  columnWidths: ColumnWidths;
  customOrder: number[] | null;
  filters: FilterOptions;
  setProducts: (products: Product[]) => void;
  setLoading: (loading: boolean) => void;
  setSortConfig: (config: SortConfig) => void;
  setColumnWidths: (widths: ColumnWidths) => void;
  setCustomOrder: (order: number[] | null) => void;
  setFilters: (filters: FilterOptions) => void;
  applyFilters: () => void;
  updateProduct: (id: number, updatedProduct: Partial<Product>) => void;
  addProduct: (product: Product) => void;
  removeProduct: (id: number) => void;
  removeProducts: (ids: number[]) => void;
}

const DEFAULT_COLUMN_WIDTHS: ColumnWidths = {
  title: 250,
  brand: 150,
  sku: 150,
  rating: 100,
  price: 120,
  stock: 120,
};

const loadFromStorage = () => {
  try {
    const savedWidths = localStorage.getItem('columnWidths');
    const savedSort = localStorage.getItem('sortConfig');
    const savedOrder = localStorage.getItem('customOrder');
    return {
      columnWidths: savedWidths ? JSON.parse(savedWidths) : DEFAULT_COLUMN_WIDTHS,
      sortConfig: savedSort ? JSON.parse(savedSort) : { key: null, direction: null },
      customOrder: savedOrder ? JSON.parse(savedOrder) : null,
    };
  } catch {
    return {
      columnWidths: DEFAULT_COLUMN_WIDTHS,
      sortConfig: { key: null, direction: null },
      customOrder: null,
    };
  }
};

const initialState = loadFromStorage();

const defaultFilters: FilterOptions = {
  category: '',
  brand: '',
  minPrice: '',
  maxPrice: '',
  minRating: '',
  inStock: null,
};

const applyFiltersToProducts = (products: Product[], filters: FilterOptions): Product[] => {
  return products.filter((product) => {
    if (filters.category && product.category !== filters.category) return false;
    if (filters.brand && product.brand !== filters.brand) return false;
    if (filters.minPrice && product.price < parseFloat(filters.minPrice)) return false;
    if (filters.maxPrice && product.price > parseFloat(filters.maxPrice)) return false;
    if (filters.minRating && product.rating < parseFloat(filters.minRating)) return false;
    if (filters.inStock !== null) {
      const hasStock = product.stock > 0;
      if (filters.inStock !== hasStock) return false;
    }
    return true;
  });
};

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],
  filteredProducts: [],
  loading: false,
  sortConfig: initialState.sortConfig,
  columnWidths: initialState.columnWidths,
  customOrder: initialState.customOrder,
  filters: defaultFilters,
  setProducts: (products: Product[]) =>
    set((state) => {
      if (state.customOrder && state.customOrder.length !== products.length) {
        localStorage.removeItem('customOrder');
        const filtered = applyFiltersToProducts(products, state.filters);
        return { products, filteredProducts: filtered, customOrder: null };
      }
      const filtered = applyFiltersToProducts(products, state.filters);
      return { products, filteredProducts: filtered };
    }),
  setLoading: (loading: boolean) => set({ loading }),
  setSortConfig: (config: SortConfig) => {
    localStorage.setItem('sortConfig', JSON.stringify(config));
    if (config.key !== null) {
      localStorage.removeItem('customOrder');
      set({ sortConfig: config, customOrder: null });
    } else {
      set({ sortConfig: config });
    }
  },
  setCustomOrder: (order: number[] | null) => {
    if (order) {
      localStorage.setItem('customOrder', JSON.stringify(order));
    } else {
      localStorage.removeItem('customOrder');
    }
    set({ customOrder: order });
  },
  setColumnWidths: (widths: ColumnWidths) => {
    localStorage.setItem('columnWidths', JSON.stringify(widths));
    set({ columnWidths: widths });
  },
  updateProduct: (id: number, updatedProduct: Partial<Product>) =>
    set((state) => ({
      products: state.products.map((p) => (p.id === id ? { ...p, ...updatedProduct } : p)),
    })),
  addProduct: (product: Product) =>
    set((state) => {
      const newProducts = [product, ...state.products];
      if (state.customOrder) {
        const newOrder = [product.id, ...state.customOrder];
        localStorage.setItem('customOrder', JSON.stringify(newOrder));
        return { products: newProducts, customOrder: newOrder };
      }
      return { products: newProducts };
    }),
  removeProduct: (id: number) =>
    set((state) => {
      const newProducts = state.products.filter((p) => p.id !== id);
      if (state.customOrder) {
        const newOrder = state.customOrder.filter((orderId) => orderId !== id);
        if (newOrder.length === 0) {
          localStorage.removeItem('customOrder');
          return { products: newProducts, customOrder: null };
        }
        localStorage.setItem('customOrder', JSON.stringify(newOrder));
        return { products: newProducts, customOrder: newOrder };
      }
      return { products: newProducts };
    }),
  removeProducts: (ids: number[]) =>
    set((state) => {
      const newProducts = state.products.filter((p) => !ids.includes(p.id));
      const filtered = applyFiltersToProducts(newProducts, state.filters);
      if (state.customOrder) {
        const newOrder = state.customOrder.filter((orderId) => !ids.includes(orderId));
        if (newOrder.length === 0) {
          localStorage.removeItem('customOrder');
          return { products: newProducts, filteredProducts: filtered, customOrder: null };
        }
        localStorage.setItem('customOrder', JSON.stringify(newOrder));
        return { products: newProducts, filteredProducts: filtered, customOrder: newOrder };
      }
      return { products: newProducts, filteredProducts: filtered };
    }),
  setFilters: (filters: FilterOptions) => {
    set({ filters });
    const state = get();
    const filtered = applyFiltersToProducts(state.products, filters);
    set({ filteredProducts: filtered });
  },
  applyFilters: () => {
    const state = get();
    const filtered = applyFiltersToProducts(state.products, state.filters);
    set({ filteredProducts: filtered });
  },
}));
