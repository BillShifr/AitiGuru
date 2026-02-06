import styled from 'styled-components';
import { media } from '../../../styles/breakpoints';
import { checkboxCellPadding, actionsCellPadding } from '../../../styles/shared';

export const AddRow = styled.tr`
  background: #f8f8f8;
  border-bottom: 2px solid #e5e5e5;
`;

export const EmptyCell = styled.td`
  padding: 16px 8px;

  ${media.mobile} {
    padding: 8px 4px;
  }
`;

export const CheckboxCell = styled.td`
  ${checkboxCellPadding}
`;

export const DataCell = styled.td<{ $width?: number }>`
  padding: 12px;
  vertical-align: middle;
  width: ${(props) => (props.$width ? `${props.$width}px` : 'auto')};

  ${media.tablet} {
    padding: 10px;
  }

  ${media.mobile} {
    padding: 8px;
  }
`;

export const Input = styled.input`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #d0d0d0;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  background: white;

  &:focus {
    border-color: #5b5fee;
  }

  ${media.mobile} {
    padding: 6px 10px;
    font-size: 13px;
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

export const ProductDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;

  ${media.mobile} {
    gap: 4px;
  }
`;

export const ActionsCell = styled.td`
  ${actionsCellPadding}
  vertical-align: middle;
`;

export const ActionsContainer = styled.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;

  ${media.mobile} {
    gap: 6px;
  }
`;

export const SaveButton = styled.button`
  padding: 8px 16px;
  background: #5b5fee;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #4a4edd;
  }

  ${media.mobile} {
    padding: 6px 12px;
    font-size: 13px;
  }
`;

export const CancelButton = styled.button`
  padding: 8px 16px;
  background: white;
  color: #666;
  border: 1px solid #d0d0d0;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #f5f5f5;
  }

  ${media.mobile} {
    padding: 6px 12px;
    font-size: 13px;
  }
`;

export const ErrorText = styled.div`
  color: #ff4444;
  font-size: 12px;
  margin-top: 4px;
`;
