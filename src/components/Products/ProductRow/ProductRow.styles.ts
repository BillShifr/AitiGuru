import styled from 'styled-components';
import { media } from '../../../styles/breakpoints';
import { checkboxCellPadding, actionsCellPadding } from '../../../styles/shared';

export const TableRow = styled.tr<{ $isDragging?: boolean }>`
  border-bottom: 1px solid #f5f5f5;
  transition: background 0.2s;
  cursor: ${(props) => (props.$isDragging ? 'grabbing' : 'default')};

  &:hover {
    background: #fafafa;
  }
`;

export const DragHandleCell = styled.td`
  width: 30px;
  padding: 16px 8px;
  cursor: grab;
  user-select: none;
  text-align: center;
  vertical-align: middle;

  &:active {
    cursor: grabbing;
  }

  ${media.tablet} {
    padding: 12px 6px;
  }

  ${media.mobile} {
    padding: 8px 4px;
    width: 24px;
  }
`;

export const DragIcon = styled.span`
  color: #ccc;
  font-size: 16px;
  line-height: 1;
  display: inline-block;
  letter-spacing: -2px;

  ${media.mobile} {
    font-size: 14px;
  }
`;

export const CheckboxCell = styled.td`
  ${checkboxCellPadding}
  text-align: center;
  vertical-align: middle;
`;

export const CheckboxInput = styled.input`
  width: 18px;
  height: 18px;
  cursor: pointer;
`;

export const DataCell = styled.td<{ $width?: number }>`
  padding: 16px 12px;
  vertical-align: middle;
  width: ${(props) => (props.$width ? `${props.$width}px` : 'auto')};

  ${media.tablet} {
    padding: 12px 8px;
  }

  ${media.mobile} {
    padding: 8px 6px;
  }
`;

export const ProductInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  ${media.mobile} {
    gap: 8px;
  }
`;

export const ProductImage = styled.img`
  width: 48px;
  height: 48px;
  object-fit: cover;
  border-radius: 8px;
  background: #f5f5f5;

  ${media.mobile} {
    width: 40px;
    height: 40px;
  }
`;

export const ProductDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;

export const ProductTitle = styled.div`
  font-weight: 500;
  color: #1a1a1a;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  ${media.mobile} {
    font-size: 14px;
  }
`;

export const ProductCategory = styled.div`
  font-size: 12px;
  color: #999;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  ${media.mobile} {
    font-size: 11px;
  }
`;

export const CellContent = styled.div<{ $editable?: boolean }>`
  cursor: ${(props) => (props.$editable ? 'pointer' : 'default')};
  padding: 4px 8px;
  border-radius: 4px;
  transition: background 0.2s;
  text-align: left;
  width: 100%;

  &:hover {
    background: ${(props) => (props.$editable ? '#f0f0f0' : 'transparent')};
  }
`;

export const EditInput = styled.input`
  width: 100%;
  padding: 4px 8px;
  border: 1px solid #5b5fee;
  border-radius: 4px;
  font-size: 14px;
  outline: none;
`;

export const Rating = styled.span<{ $low?: boolean }>`
  color: ${(props) => (props.$low ? '#ff4444' : '#333')};
  font-weight: ${(props) => (props.$low ? '600' : '400')};
`;

export const StockBadge = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  background: #f0f9ff;
  border-radius: 12px;
  font-size: 13px;
  color: #0284c7;

  ${media.mobile} {
    padding: 3px 10px;
    font-size: 12px;
  }
`;

export const StockIcon = styled.span`
  font-size: 10px;
  letter-spacing: 2px;
`;

export const ActionsCell = styled.td`
  ${actionsCellPadding}
  vertical-align: middle;
`;

export const ActionsContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;

  ${media.mobile} {
    gap: 4px;
  }
`;

export const ActionButton = styled.button`
  width: 32px;
  height: 32px;
  border: none;
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  font-size: 18px;
  font-weight: 600;
  color: #5b5fee;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
  flex-shrink: 0;

  img {
    width: 16px;
    height: 16px;
  }

  &:hover {
    background: #f0f0ff;
  }

  ${media.mobile} {
    width: 28px;
    height: 28px;
    font-size: 16px;

    img {
      width: 14px;
      height: 14px;
    }
  }
`;
