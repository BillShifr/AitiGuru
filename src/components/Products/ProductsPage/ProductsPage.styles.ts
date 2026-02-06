import styled from 'styled-components';
import { media } from '../../../styles/breakpoints';

export const Container = styled.div`
  min-height: 100vh;
  background: #f9f9f9;
  padding: 24px;

  ${media.tablet} {
    padding: 20px;
  }

  ${media.mobile} {
    padding: 16px;
  }
`;

export const TopBar = styled.div`
  background: white;
  border-radius: 16px;
  padding: 20px 24px;
  margin-bottom: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 20px;
  overflow-x: auto;

  ${media.tablet} {
    padding: 16px 20px;
    margin-bottom: 20px;
    gap: 16px;
  }

  ${media.mobile} {
    padding: 12px 16px;
    margin-bottom: 16px;
    border-radius: 12px;
    gap: 12px;
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto;
  }
`;

export const Title = styled.h1`
  font-size: 24px;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0;
  white-space: nowrap;
  flex-shrink: 0;

  ${media.tablet} {
    font-size: 22px;
  }

  ${media.mobile} {
    font-size: 20px;
  }
`;

export const SearchBarContainer = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
  max-width: 600px;
  margin: 0 auto;

  ${media.tablet} {
    max-width: 500px;
  }

  ${media.mobile} {
    max-width: 100%;
    grid-row: 2;
  }
`;

export const TopBarActions = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: nowrap;
  flex-shrink: 0;

  ${media.tablet} {
    gap: 12px;
  }

  ${media.mobile} {
    gap: 8px;
    grid-row: 3;
    justify-content: center;
    flex-wrap: wrap;
  }
`;

export const IconButton = styled.button<{ $active?: boolean }>`
  width: 40px;
  height: 40px;
  border: none;
  background: ${(props) => (props.$active ? '#f0f7ff' : '#f5f5f5')};
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
  flex-shrink: 0;
  border: 1px solid ${(props) => (props.$active ? '#4a90e2' : 'transparent')};

  img {
    width: 20px;
    height: 20px;
    opacity: ${(props) => (props.$active ? '1' : '0.7')};
  }

  &:hover {
    background: ${(props) => (props.$active ? '#e0f0ff' : '#e8e8e8')};
  }

  ${media.mobile} {
    width: 36px;
    height: 36px;

    img {
      width: 18px;
      height: 18px;
    }
  }
`;

export const LogoutButton = styled.button`
  padding: 10px 20px;
  background: #ff4444;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
  white-space: nowrap;
  flex-shrink: 0;

  &:hover {
    background: #dd3333;
  }

  ${media.mobile} {
    padding: 8px 16px;
    font-size: 13px;
  }
`;

export const Content = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;
