import { HeaderActions, IconButton, DeleteButton, AddButton } from './TableActions.styles';
import RefreshIcon from '../../../../assets/Refresh.svg';
import FilterIcon from '../../../../assets/Filter.svg';
import type { TFunction } from 'i18next';

interface TableActionsProps {
  selectedCount: number;
  onAddClick: () => void;
  onDeleteSelected: () => void;
  onRefresh: () => void;
  onFilterClick: () => void;
  t: TFunction;
}

export const TableActions: React.FC<TableActionsProps> = ({
  selectedCount,
  onAddClick,
  onDeleteSelected,
  onRefresh,
  onFilterClick,
  t,
}) => {
  return (
    <HeaderActions>
      {selectedCount > 0 && (
        <DeleteButton onClick={onDeleteSelected}>
          {t('products.delete')} ({selectedCount})
        </DeleteButton>
      )}
      <IconButton title={t('products.refresh')} onClick={onRefresh}>
        <img src={RefreshIcon} alt="Refresh" width="36" height="36" />
      </IconButton>
      <IconButton title={t('products.filter')} onClick={onFilterClick}>
        <img src={FilterIcon} alt="Filter" width="36" height="36" />
      </IconButton>
      <AddButton onClick={onAddClick}>
        <span>+</span> {t('products.add')}
      </AddButton>
    </HeaderActions>
  );
};
