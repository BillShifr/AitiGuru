import { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Product, ColumnWidths } from '../../../types';
import { useProductsStore } from '../../../store';
import { productsAPI } from '../../../api';
import toast from 'react-hot-toast';
import { DEFAULT_IMAGE_PLACEHOLDER, NON_EDITABLE_FIELDS } from '../../../constants';
import VectorIcon from '../../../assets/Vector.svg';
import {
  TableRow,
  DragHandleCell,
  DragIcon,
  CheckboxCell,
  CheckboxInput,
  DataCell,
  ProductInfo,
  ProductImage,
  ProductDetails,
  ProductTitle,
  ProductCategory,
  CellContent,
  EditInput,
  Rating,
  StockBadge,
  StockIcon,
  ActionsCell,
  ActionsContainer,
  ActionButton,
} from './ProductRow.styles';

interface ProductRowProps {
  product: Product;
  columnWidths: ColumnWidths;
  isSelected?: boolean;
  onSelect?: (checked: boolean) => void;
}

const ProductRow: React.FC<ProductRowProps> = ({
  product,
  columnWidths,
  isSelected = false,
  onSelect,
}) => {
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const updateProduct = useProductsStore((state) => state.updateProduct);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: product.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleEdit = (field: keyof Product, value: string | number) => {
    setIsEditing(field);
    setEditValue(String(value));
  };

  const handleSave = async (field: keyof Product) => {
    if (NON_EDITABLE_FIELDS.includes(field)) {
      setIsEditing(null);
      return;
    }

    try {
      let parsedValue: string | number = editValue;
      if (field === 'price') {
        parsedValue = parseFloat(editValue);
      }

      await productsAPI.update(product.id, { [field]: parsedValue });
      updateProduct(product.id, { [field]: parsedValue });
      toast.success('Товар обновлен');
    } catch {
      toast.error('Ошибка обновления товара');
    } finally {
      setIsEditing(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, field: keyof Product) => {
    if (e.key === 'Enter') {
      handleSave(field);
    } else if (e.key === 'Escape') {
      setIsEditing(null);
    }
  };

  const renderCell = (field: keyof Product, value: string | number, editable: boolean = true) => {
    const isCurrentlyEditing = isEditing === field;

    if (isCurrentlyEditing && editable) {
      return (
        <EditInput
          type={field === 'price' ? 'number' : 'text'}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={() => handleSave(field)}
          onKeyDown={(e) => handleKeyDown(e, field)}
          autoFocus
        />
      );
    }

    return (
      <CellContent onClick={() => editable && handleEdit(field, value)} $editable={editable}>
        {value}
      </CellContent>
    );
  };

  return (
    <TableRow ref={setNodeRef} style={style} $isDragging={isDragging}>
      <DragHandleCell {...attributes} {...listeners}>
        <DragIcon>⋮⋮</DragIcon>
      </DragHandleCell>
      <CheckboxCell>
        <CheckboxInput
          type="checkbox"
          checked={isSelected}
          onChange={(e) => onSelect?.(e.target.checked)}
        />
      </CheckboxCell>
      <DataCell $width={columnWidths.title}>
        <ProductInfo>
          <ProductImage
            src={product.thumbnail || DEFAULT_IMAGE_PLACEHOLDER}
            alt={product.title}
            onError={(e) => {
              e.currentTarget.src = DEFAULT_IMAGE_PLACEHOLDER;
            }}
          />
          <ProductDetails>
            <ProductTitle>{product.title}</ProductTitle>
            <ProductCategory>{product.category}</ProductCategory>
          </ProductDetails>
        </ProductInfo>
      </DataCell>
      <DataCell $width={columnWidths.brand}>{renderCell('brand', product.brand)}</DataCell>
      <DataCell $width={columnWidths.sku}>{renderCell('sku', product.sku)}</DataCell>
      <DataCell $width={columnWidths.rating}>
        <Rating $low={product.rating < 3}>{product.rating.toFixed(1)}/5</Rating>
      </DataCell>
      <DataCell $width={columnWidths.price}>{renderCell('price', `${product.price} ₽`)}</DataCell>
      <DataCell $width={columnWidths.stock}>
        <StockBadge>
          <StockIcon>▮▮▮</StockIcon>
        </StockBadge>
      </DataCell>
      <ActionsCell>
        <ActionsContainer>
          <ActionButton
            title="Добавить в корзину"
            onClick={() => toast.success(`${product.title} добавлен в корзину`)}
          >
            +
          </ActionButton>
          <ActionButton title="Дополнительные опции">
            <img src={VectorIcon} alt="More" width="16" height="16" />
          </ActionButton>
        </ActionsContainer>
      </ActionsCell>
    </TableRow>
  );
};

export default ProductRow;
