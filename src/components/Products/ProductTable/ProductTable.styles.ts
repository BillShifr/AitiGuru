import styled from 'styled-components';
import { media } from '../../../styles/breakpoints';

export const Container = styled.div`
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);

  ${media.mobile} {
    border-radius: 12px;
  }
`;

export const TableHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #f5f5f5;

  ${media.tablet} {
    padding: 16px 20px;
    flex-wrap: wrap;
    gap: 12px;
  }

  ${media.mobile} {
    padding: 12px 16px;
    gap: 8px;
  }
`;

export const TableTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0;

  ${media.tablet} {
    font-size: 18px;
  }

  ${media.mobile} {
    font-size: 16px;
  }
`;

export const TableWrapper = styled.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;

  ${media.tablet} {
    overflow-x: scroll;
  }
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 1200px;

  ${media.tablet} {
    min-width: 1000px;
  }

  ${media.mobile} {
    min-width: 800px;
  }
`;

export const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  gap: 16px;

  ${media.mobile} {
    padding: 60px 20px;
  }
`;

export const LoadingText = styled.p`
  color: #666;
  font-size: 16px;
  margin: 0;

  ${media.mobile} {
    font-size: 14px;
  }
`;
