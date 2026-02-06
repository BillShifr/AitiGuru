import styled from 'styled-components';
import { media } from '../../styles/breakpoints';

export const TableWrapper = styled.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;

  ${media.tablet} {
    overflow-x: scroll;
  }
`;

export const StyledTable = styled.table<{ $minWidth: string }>`
  width: 100%;
  border-collapse: collapse;
  min-width: ${(props) => props.$minWidth};

  ${media.mobile} {
    min-width: 600px;
  }
`;

export const TableHead = styled.thead`
  background: #fafafa;
  border-bottom: 1px solid #f0f0f0;
`;

export const TableBody = styled.tbody``;

export const TableRow = styled.tr`
  border-bottom: 1px solid #f5f5f5;
  transition: background 0.2s;

  &:hover {
    background: #fafafa;
  }
`;

export const TableHeader = styled.th<{ $sortable?: boolean; $width?: number }>`
  position: relative;
  padding: 16px;
  text-align: left;
  font-weight: 600;
  font-size: 14px;
  color: #666;
  cursor: ${(props) => (props.$sortable ? 'pointer' : 'default')};
  user-select: none;
  white-space: nowrap;
  width: ${(props) => (props.$width ? `${props.$width}px` : 'auto')};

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

export const TableCell = styled.td<{ $width?: number }>`
  padding: 16px;
  text-align: left;
  vertical-align: middle;
  width: ${(props) => (props.$width ? `${props.$width}px` : 'auto')};

  ${media.tablet} {
    padding: 12px;
  }

  ${media.mobile} {
    padding: 8px;
  }
`;
