import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import type { Product } from '../../../../types';
import {
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalTitle,
  CloseButton,
  FilterForm,
  FilterGroup,
  FilterLabel,
  FilterInput,
  FilterSelect,
  PriceRangeContainer,
  PriceSeparator,
  FilterActions,
  FilterButton,
  ResetButton,
} from './FilterModal.styles';

export interface FilterOptions {
  category: string;
  brand: string;
  minPrice: string;
  maxPrice: string;
  minRating: string;
  inStock: boolean | null;
}

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onApply: (filters: FilterOptions) => void;
  currentFilters: FilterOptions;
}

export const FilterModal: React.FC<FilterModalProps> = ({
  isOpen,
  onClose,
  products,
  onApply,
  currentFilters,
}) => {
  const { t } = useTranslation();
  const [filters, setFilters] = useState<FilterOptions>(currentFilters);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        setFilters(currentFilters);
      }, 0);
    }
  }, [currentFilters, isOpen]);

  if (!isOpen) return null;

  const categories = Array.from(new Set(products.map((p) => p.category).filter(Boolean))).sort();
  const brands = Array.from(new Set(products.map((p) => p.brand).filter(Boolean))).sort();

  const handleChange = (field: keyof FilterOptions, value: string | boolean | null) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const handleReset = () => {
    const resetFilters: FilterOptions = {
      category: '',
      brand: '',
      minPrice: '',
      maxPrice: '',
      minRating: '',
      inStock: null,
    };
    setFilters(resetFilters);
    onApply(resetFilters);
    onClose();
  };

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>{t('products.filters')}</ModalTitle>
          <CloseButton onClick={onClose}>✕</CloseButton>
        </ModalHeader>

        <FilterForm onSubmit={(e) => e.preventDefault()}>
          <FilterGroup>
            <FilterLabel>{t('products.category')}</FilterLabel>
            <FilterSelect
              value={filters.category}
              onChange={(e) => handleChange('category', e.target.value)}
            >
              <option value="">{t('products.allCategories')}</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </FilterSelect>
          </FilterGroup>

          <FilterGroup>
            <FilterLabel>{t('products.brand')}</FilterLabel>
            <FilterSelect
              value={filters.brand}
              onChange={(e) => handleChange('brand', e.target.value)}
            >
              <option value="">{t('products.allBrands')}</option>
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </FilterSelect>
          </FilterGroup>

          <FilterGroup>
            <FilterLabel>{t('products.price')}</FilterLabel>
            <PriceRangeContainer>
              <FilterInput
                type="number"
                placeholder={t('products.from')}
                value={filters.minPrice}
                onChange={(e) => handleChange('minPrice', e.target.value)}
                min="0"
              />
              <PriceSeparator>—</PriceSeparator>
              <FilterInput
                type="number"
                placeholder={t('products.to')}
                value={filters.maxPrice}
                onChange={(e) => handleChange('maxPrice', e.target.value)}
                min="0"
              />
            </PriceRangeContainer>
          </FilterGroup>

          <FilterGroup>
            <FilterLabel>{t('products.minRating')}</FilterLabel>
            <FilterInput
              type="number"
              placeholder={t('products.minRatingPlaceholder')}
              value={filters.minRating}
              onChange={(e) => handleChange('minRating', e.target.value)}
              min="0"
              max="5"
              step="0.1"
            />
          </FilterGroup>

          <FilterGroup>
            <FilterLabel>{t('products.inStock')}</FilterLabel>
            <FilterSelect
              value={filters.inStock === null ? '' : filters.inStock ? 'true' : 'false'}
              onChange={(e) => {
                const value = e.target.value;
                handleChange('inStock', value === '' ? null : value === 'true');
              }}
            >
              <option value="">{t('products.all')}</option>
              <option value="true">{t('products.inStockOption')}</option>
              <option value="false">{t('products.outOfStock')}</option>
            </FilterSelect>
          </FilterGroup>

          <FilterActions>
            <ResetButton type="button" onClick={handleReset}>
              {t('products.reset')}
            </ResetButton>
            <FilterButton type="button" onClick={handleApply}>
              {t('products.apply')}
            </FilterButton>
          </FilterActions>
        </FilterForm>
      </ModalContent>
    </ModalOverlay>
  );
};
