import styled from 'styled-components';
import { media } from '../../../../styles/breakpoints';

export const Pagination = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-top: 1px solid #f5f5f5;

  ${media.tablet} {
    padding: 16px 20px;
    flex-direction: column;
    gap: 12px;
  }

  ${media.mobile} {
    padding: 12px 16px;
  }
`;

export const PaginationText = styled.span`
  color: #666;
  font-size: 14px;

  ${media.mobile} {
    font-size: 13px;
  }
`;

export const PaginationButtons = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;

  ${media.mobile} {
    gap: 4px;
    flex-wrap: wrap;
    justify-content: center;
  }
`;

export const PageButton = styled.button<{ $active?: boolean }>`
  min-width: 36px;
  height: 36px;
  padding: 0 12px;
  border: 1px solid ${(props) => (props.$active ? '#5b5fee' : '#e5e5e5')};
  background: ${(props) => (props.$active ? '#5b5fee' : 'white')};
  color: ${(props) => (props.$active ? 'white' : '#666')};
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;

  &:hover:not(:disabled) {
    background: ${(props) => (props.$active ? '#4a4ed9' : '#f9f9f9')};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  ${media.mobile} {
    min-width: 32px;
    height: 32px;
    padding: 0 8px;
    font-size: 13px;
  }
`;
