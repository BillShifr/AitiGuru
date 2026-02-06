import styled from 'styled-components';
import { media } from '../../../../styles/breakpoints';

export const HeaderRow = styled.tr`
  background: #fafafa;
  border-bottom: 1px solid #f0f0f0;
`;

export const DragHandleHeader = styled.th`
  width: 30px;
  padding: 16px 8px;

  ${media.mobile} {
    width: 24px;
    padding: 8px 4px;
  }
`;

export const CheckboxInput = styled.input`
  width: 18px;
  height: 18px;
  cursor: pointer;
`;

export const CheckboxCell = styled.th`
  width: 50px;
  padding: 16px;
  text-align: center;

  ${media.mobile} {
    width: 40px;
    padding: 8px;
  }
`;

export const HeaderCell = styled.th<{ $width?: number; $sortable?: boolean }>`
  padding: 16px;
  text-align: left;
  font-weight: 600;
  font-size: 14px;
  color: #666;
  position: relative;
  cursor: ${(props) => (props.$sortable ? 'pointer' : 'default')};
  user-select: none;
  width: ${(props) => (props.$width ? `${props.$width}px` : 'auto')};
  white-space: nowrap;

  &:hover {
    background: ${(props) => (props.$sortable ? '#f0f0f0' : 'transparent')};
  }

  ${media.tablet} {
    padding: 12px;
    font-size: 13px;
  }

  ${media.mobile} {
    padding: 8px;
    font-size: 12px;
  }
`;

export const SortIndicator = styled.span`
  margin-left: 8px;
  color: #5b5fee;
  font-size: 12px;
`;

export const Resizer = styled.div`
  position: absolute;
  right: 0;
  top: 0;
  height: 100%;
  width: 5px;
  cursor: col-resize;
  user-select: none;
  touch-action: none;

  &:hover {
    background: #5b5fee;
  }
`;

export const ActionsCell = styled.th`
  width: 150px;
  padding: 16px;
  text-align: right;

  ${media.tablet} {
    width: 120px;
    padding: 12px;
  }

  ${media.mobile} {
    width: 100px;
    padding: 8px;
  }
`;
