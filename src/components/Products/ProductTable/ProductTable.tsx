import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useProductsStore } from '../../../store';
import type { Product } from '../../../types';
import { ProductRow } from '../ProductRow';
import { AddProductRow } from '../AddProductRow';
import { LoadingSpinner } from '../../common';
import { productsAPI } from '../../../api';
import toast from 'react-hot-toast';
import {
  usePagination,
  useSelection,
  useDragAndDrop,
  useColumnResize,
  useProductSort,
} from '../../../hooks';
import { TableHeaderComponent } from './TableHeader';
import { TablePagination } from './TablePagination';
import { TableActions } from './TableActions';
import { FilterModal } from './FilterModal';
import {
  Container,
  TableHeader,
  TableTitle,
  TableWrapper,
  Table,
  LoadingContainer,
  LoadingText,
} from './ProductTable.styles';

interface ProductTableProps {
  onAddProduct: (product: Partial<Product>) => Promise<void>;
}

export const ProductTable: React.FC<ProductTableProps> = ({ onAddProduct }) => {
  const { t } = useTranslation();
  const {
    products,
    filteredProducts,
    loading,
    sortConfig,
    setSortConfig,
    columnWidths,
    setColumnWidths,
    customOrder,
    setCustomOrder,
    filters,
    setFilters,
    removeProducts,
  } = useProductsStore();

  const [isAdding, setIsAdding] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const sortedProducts = useProductSort({ products: filteredProducts, sortConfig, customOrder });

  const {
    currentPage,
    totalPages,
    startIndex,
    endIndex,
    paginatedItems: paginatedProducts,
    handlePageChange,
    handlePrevPage,
    handleNextPage,
    getPageNumbers,
    setCurrentPage,
  } = usePagination({
    items: sortedProducts,
    dependencies: [products.length, sortConfig.key, sortConfig.direction],
  });

  const {
    selectedIds,
    isAllSelected,
    isIndeterminate,
    handleSelectAll,
    handleSelectItem,
    clearSelection,
  } = useSelection({
    items: paginatedProducts,
    getId: (product) => product.id,
  });

  const { sensors, handleDragEnd } = useDragAndDrop({
    items: sortedProducts,
    customOrder,
    getId: (product) => product.id,
    onReorder: (newOrder) => {
      setCustomOrder(newOrder);
      setCurrentPage(1);
    },
    onClearSort: () => setSortConfig({ key: null, direction: null }),
  });

  const { handleMouseDown, handleMouseMove, handleMouseUp } = useColumnResize({
    columnWidths,
    onWidthsChange: setColumnWidths,
  });

  const handleSort = (key: keyof Product) => {
    let direction: 'asc' | 'desc' | null = 'asc';

    if (sortConfig.key === key) {
      if (sortConfig.direction === 'asc') {
        direction = 'desc';
      } else if (sortConfig.direction === 'desc') {
        direction = null;
      }
    }

    setSortConfig({
      key: direction ? key : null,
      direction,
    });

    if (direction !== null) {
      setCustomOrder(null);
    }
  };

  const handleAddClick = () => {
    setIsAdding(true);
  };

  const handleSaveAdd = async (newProduct: Partial<Product>) => {
    await onAddProduct(newProduct);
    setIsAdding(false);
  };

  const handleCancelAdd = () => {
    setIsAdding(false);
  };

  const handleDeleteSelected = async () => {
    if (selectedIds.size === 0) return;

    try {
      const idsArray = Array.from(selectedIds);
      await Promise.all(idsArray.map((id) => productsAPI.delete(id)));
      removeProducts(idsArray);
      toast.success(`${t('products.productsDeleted')}: ${selectedIds.size}`);
      clearSelection();
    } catch {
      toast.error(t('products.deleteProductsError'));
    }
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  const handleFilterClick = () => {
    setIsFilterOpen(true);
  };

  const handleApplyFilters = (newFilters: typeof filters) => {
    setFilters(newFilters);
  };

  return (
    <Container>
      <TableHeader>
        <TableTitle>{t('products.allItems')}</TableTitle>
        <TableActions
          selectedCount={selectedIds.size}
          onAddClick={handleAddClick}
          onDeleteSelected={handleDeleteSelected}
          onRefresh={handleRefresh}
          onFilterClick={handleFilterClick}
          t={t}
        />
      </TableHeader>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <TableWrapper onMouseMove={handleMouseMove} onMouseUp={handleMouseUp}>
          {loading ? (
            <LoadingContainer>
              <LoadingSpinner />
              <LoadingText>{t('products.loading')}</LoadingText>
            </LoadingContainer>
          ) : (
            <SortableContext
              items={sortedProducts.map((p) => p.id)}
              strategy={verticalListSortingStrategy}
            >
              <Table>
                <TableHeaderComponent
                  columnWidths={columnWidths}
                  sortConfig={sortConfig}
                  isAllSelected={isAllSelected}
                  isIndeterminate={isIndeterminate}
                  onSelectAll={handleSelectAll}
                  onSort={handleSort}
                  onMouseDown={handleMouseDown}
                />
                <tbody>
                  {isAdding && (
                    <AddProductRow
                      onSave={handleSaveAdd}
                      onCancel={handleCancelAdd}
                      columnWidths={columnWidths}
                    />
                  )}
                  {paginatedProducts.map((product) => (
                    <ProductRow
                      key={product.id}
                      product={product}
                      columnWidths={columnWidths}
                      isSelected={selectedIds.has(product.id)}
                      onSelect={(checked: boolean) => handleSelectItem(product.id, checked)}
                    />
                  ))}
                </tbody>
              </Table>
            </SortableContext>
          )}
        </TableWrapper>
      </DndContext>

      {!loading && (
        <TablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          startIndex={startIndex}
          endIndex={endIndex}
          totalItems={sortedProducts.length}
          onPageChange={handlePageChange}
          onPrevPage={handlePrevPage}
          onNextPage={handleNextPage}
          getPageNumbers={getPageNumbers}
        />
      )}

      <FilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        products={products}
        onApply={handleApplyFilters}
        currentFilters={filters}
      />
    </Container>
  );
};
