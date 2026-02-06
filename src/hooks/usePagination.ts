import { useState, useEffect, useRef, useMemo } from 'react';
import { ITEMS_PER_PAGE } from '../constants';

interface UsePaginationProps<T> {
  items: T[];
  dependencies?: unknown[];
}

export const usePagination = <T>({ items, dependencies = [] }: UsePaginationProps<T>) => {
  const [currentPage, setCurrentPage] = useState(1);
  const prevDepsRef = useRef<string>(JSON.stringify(dependencies));

  const totalPages = Math.ceil(items.length / ITEMS_PER_PAGE);

  useEffect(() => {
    const currentDeps = JSON.stringify(dependencies);
    if (prevDepsRef.current !== currentDeps) {
      prevDepsRef.current = currentDeps;
      setTimeout(() => {
        setCurrentPage(1);
      }, 0);
    }
  }, [dependencies]);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedItems = useMemo(
    () => items.slice(startIndex, endIndex),
    [items, startIndex, endIndex]
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const getPageNumbers = (): (number | string)[] => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else if (currentPage <= 3) {
      for (let i = 1; i <= 4; i++) {
        pages.push(i);
      }
      pages.push('...');
      pages.push(totalPages);
    } else if (currentPage >= totalPages - 2) {
      pages.push(1);
      pages.push('...');
      for (let i = totalPages - 3; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      pages.push('...');
      for (let i = currentPage - 1; i <= currentPage + 1; i++) {
        pages.push(i);
      }
      pages.push('...');
      pages.push(totalPages);
    }

    return pages;
  };

  return {
    currentPage,
    totalPages,
    startIndex,
    endIndex,
    paginatedItems,
    handlePageChange,
    handlePrevPage,
    handleNextPage,
    getPageNumbers,
    setCurrentPage,
  };
};
