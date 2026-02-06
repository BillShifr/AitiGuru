import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Product, ColumnWidths } from '../../../types';
import toast from 'react-hot-toast';
import { validateRequired, validatePrice } from '../../../utils';
import {
  AddRow,
  EmptyCell,
  CheckboxCell,
  DataCell,
  Input,
  ProductInfo,
  ProductDetails,
  ActionsCell,
  ActionsContainer,
  SaveButton,
  CancelButton,
  ErrorText,
} from './AddProductRow.styles';

interface AddProductRowProps {
  onSave: (product: Partial<Product>) => Promise<void>;
  onCancel: () => void;
  columnWidths: ColumnWidths;
}

const AddProductRow: React.FC<AddProductRowProps> = ({ onSave, onCancel, columnWidths }) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    title: '',
    brand: '',
    sku: '',
    price: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    const titleError = validateRequired(formData.title);
    if (titleError) newErrors.title = titleError;

    const brandError = validateRequired(formData.brand);
    if (brandError) newErrors.brand = brandError;

    const skuError = validateRequired(formData.sku);
    if (skuError) newErrors.sku = skuError;

    const priceError = validatePrice(formData.price);
    if (priceError) newErrors.price = priceError;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) {
      toast.error(t('products.validateFields'));
      return;
    }

    setIsSubmitting(true);

    try {
      const newProduct: Partial<Product> = {
        title: formData.title,
        brand: formData.brand,
        sku: formData.sku,
        price: parseFloat(formData.price),
        category: 'general',
        thumbnail: '',
        rating: 0,
        stock: 0,
      };

      await onSave(newProduct);
    } catch {
      toast.error(t('products.addError'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AddRow>
      <EmptyCell />
      <CheckboxCell />
      <DataCell $width={columnWidths.title}>
        <ProductInfo>
          <ProductDetails>
            <Input
              type="text"
              placeholder={t('products.productNamePlaceholder')}
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
            />
            {errors.title && <ErrorText>{errors.title}</ErrorText>}
          </ProductDetails>
        </ProductInfo>
      </DataCell>
      <DataCell $width={columnWidths.brand}>
        <Input
          type="text"
          placeholder={t('products.vendorPlaceholder')}
          value={formData.brand}
          onChange={(e) => handleChange('brand', e.target.value)}
        />
        {errors.brand && <ErrorText>{errors.brand}</ErrorText>}
      </DataCell>
      <DataCell $width={columnWidths.sku}>
        <Input
          type="text"
          placeholder={t('products.skuPlaceholder')}
          value={formData.sku}
          onChange={(e) => handleChange('sku', e.target.value)}
        />
        {errors.sku && <ErrorText>{errors.sku}</ErrorText>}
      </DataCell>
      <DataCell $width={columnWidths.rating}>—</DataCell>
      <DataCell $width={columnWidths.price}>
        <Input
          type="number"
          placeholder={t('products.pricePlaceholder')}
          value={formData.price}
          onChange={(e) => handleChange('price', e.target.value)}
          step="0.01"
        />
        {errors.price && <ErrorText>{errors.price}</ErrorText>}
      </DataCell>
      <DataCell $width={columnWidths.stock}>—</DataCell>
      <ActionsCell>
        <ActionsContainer>
          <SaveButton onClick={handleSave} disabled={isSubmitting}>
            {isSubmitting ? '...' : '✓'}
          </SaveButton>
          <CancelButton onClick={onCancel} disabled={isSubmitting}>
            ✕
          </CancelButton>
        </ActionsContainer>
      </ActionsCell>
    </AddRow>
  );
};

export default AddProductRow;
