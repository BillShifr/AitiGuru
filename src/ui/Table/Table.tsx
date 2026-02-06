import { type HTMLAttributes } from 'react';
import {
  TableWrapper,
  StyledTable,
  TableHead,
  TableBody,
  TableRow,
  TableHeader,
  TableCell,
} from './Table.styles';

export interface TableProps extends HTMLAttributes<HTMLTableElement> {
  minWidth?: string;
}

const TableComponent: React.FC<TableProps> & {
  Head: typeof TableHead;
  Body: typeof TableBody;
  Row: typeof TableRow;
  Header: typeof TableHeader;
  Cell: typeof TableCell;
} = Object.assign(
  ({ children, minWidth = '800px', ...props }: TableProps) => {
    return (
      <TableWrapper>
        <StyledTable $minWidth={minWidth} {...props}>
          {children}
        </StyledTable>
      </TableWrapper>
    );
  },
  {
    Head: TableHead,
    Body: TableBody,
    Row: TableRow,
    Header: TableHeader,
    Cell: TableCell,
  }
);

export const Table = TableComponent;
