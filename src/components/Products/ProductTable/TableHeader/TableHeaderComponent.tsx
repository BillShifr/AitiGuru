import { useTranslation } from 'react-i18next';
import type { Product, ColumnWidths, SortConfig } from '../../../../types';
import {
  HeaderRow,
  DragHandleHeader,
  CheckboxCell,
  CheckboxInput,
  HeaderCell,
  SortIndicator,
  Resizer,
  ActionsCell,
} from './TableHeaderComponent.styles';

interface TableHeaderComponentProps {
  columnWidths: ColumnWidths;
  sortConfig: SortConfig;
  isAllSelected: boolean;
  isIndeterminate: boolean;
  onSelectAll: (checked: boolean) => void;
  onSort: (key: keyof Product) => void;
  onMouseDown: (column: string) => void;
}

export const TableHeaderComponent: React.FC<TableHeaderComponentProps> = ({
  columnWidths,
  sortConfig,
  isAllSelected,
  isIndeterminate,
  onSelectAll,
  onSort,
  onMouseDown,
}) => {
  const { t } = useTranslation();
  return (
    <thead>
      <HeaderRow>
        <DragHandleHeader></DragHandleHeader>
        <CheckboxCell>
          <CheckboxInput
            type="checkbox"
            checked={isAllSelected}
            ref={(input: HTMLInputElement | null) => {
              if (input) input.indeterminate = isIndeterminate;
            }}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => onSelectAll(e.target.checked)}
          />
        </CheckboxCell>
        <HeaderCell $width={columnWidths.title} onClick={() => onSort('title')} $sortable>
          {t('products.name')}
          {sortConfig.key === 'title' && (
            <SortIndicator>{sortConfig.direction === 'asc' ? '↑' : '↓'}</SortIndicator>
          )}
          <Resizer onMouseDown={() => onMouseDown('title')} />
        </HeaderCell>
        <HeaderCell $width={columnWidths.brand} onClick={() => onSort('brand')} $sortable>
          {t('products.vendor')}
          {sortConfig.key === 'brand' && (
            <SortIndicator>{sortConfig.direction === 'asc' ? '↑' : '↓'}</SortIndicator>
          )}
          <Resizer onMouseDown={() => onMouseDown('brand')} />
        </HeaderCell>
        <HeaderCell $width={columnWidths.sku} onClick={() => onSort('sku')} $sortable>
          {t('products.sku')}
          {sortConfig.key === 'sku' && (
            <SortIndicator>{sortConfig.direction === 'asc' ? '↑' : '↓'}</SortIndicator>
          )}
          <Resizer onMouseDown={() => onMouseDown('sku')} />
        </HeaderCell>
        <HeaderCell $width={columnWidths.rating} onClick={() => onSort('rating')} $sortable>
          {t('products.rating')}
          {sortConfig.key === 'rating' && (
            <SortIndicator>{sortConfig.direction === 'asc' ? '↑' : '↓'}</SortIndicator>
          )}
          <Resizer onMouseDown={() => onMouseDown('rating')} />
        </HeaderCell>
        <HeaderCell $width={columnWidths.price} onClick={() => onSort('price')} $sortable>
          {t('products.priceRub')}
          {sortConfig.key === 'price' && (
            <SortIndicator>{sortConfig.direction === 'asc' ? '↑' : '↓'}</SortIndicator>
          )}
          <Resizer onMouseDown={() => onMouseDown('price')} />
        </HeaderCell>
        <HeaderCell $width={columnWidths.stock} onClick={() => onSort('stock')} $sortable>
          {t('products.quantity')}
          {sortConfig.key === 'stock' && (
            <SortIndicator>{sortConfig.direction === 'asc' ? '↑' : '↓'}</SortIndicator>
          )}
          <Resizer onMouseDown={() => onMouseDown('stock')} />
        </HeaderCell>
        <ActionsCell></ActionsCell>
      </HeaderRow>
    </thead>
  );
};
