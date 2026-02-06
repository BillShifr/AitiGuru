import { useTranslation } from 'react-i18next';
import {
  Pagination,
  PaginationText,
  PaginationButtons,
  PageButton,
} from './TablePagination.styles';

interface TablePaginationProps {
  currentPage: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPrevPage: () => void;
  onNextPage: () => void;
  getPageNumbers: () => (number | string)[];
}

export const TablePagination: React.FC<TablePaginationProps> = ({
  currentPage,
  totalPages,
  startIndex,
  endIndex,
  totalItems,
  onPageChange,
  onPrevPage,
  onNextPage,
  getPageNumbers,
}) => {
  const { t } = useTranslation();
  return (
    <Pagination>
      <PaginationText>
        {t('products.shown')} {startIndex + 1}-{Math.min(endIndex, totalItems)} {t('products.of')}{' '}
        {totalItems}
      </PaginationText>
      <PaginationButtons>
        <PageButton onClick={onPrevPage} disabled={currentPage === 1}>
          ‹
        </PageButton>
        {getPageNumbers().map((page, index) => {
          if (page === '...') {
            return (
              <PageButton key={`ellipsis-${index}`} disabled>
                ...
              </PageButton>
            );
          }
          return (
            <PageButton
              key={page}
              $active={currentPage === page}
              onClick={() => onPageChange(page as number)}
            >
              {page}
            </PageButton>
          );
        })}
        <PageButton onClick={onNextPage} disabled={currentPage === totalPages}>
          ›
        </PageButton>
      </PaginationButtons>
    </Pagination>
  );
};
