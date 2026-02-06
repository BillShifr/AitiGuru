import styled from 'styled-components';
import { media } from '../../../../styles/breakpoints';

export const HeaderActions = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;

  ${media.tablet} {
    gap: 8px;
  }

  ${media.mobile} {
    gap: 6px;
    flex-wrap: wrap;
  }
`;

export const IconButton = styled.button`
  width: 48px;
  height: 48px;
  border: none;
  background: white;
  border-radius: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
  border: 1px solid #e5e5e5;

  &:hover {
    background: #f9f9f9;
  }

  ${media.tablet} {
    width: 44px;
    height: 44px;
  }

  ${media.mobile} {
    width: 40px;
    height: 40px;
  }
`;

export const AddButton = styled.button`
  padding: 12px 24px;
  background: #5b5fee;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background 0.2s;

  span {
    font-size: 18px;
    font-weight: 600;
  }

  &:hover {
    background: #4a4ed9;
  }

  ${media.tablet} {
    padding: 10px 20px;
    font-size: 13px;
  }

  ${media.mobile} {
    padding: 8px 16px;
    font-size: 12px;
    gap: 4px;
  }
`;

export const DeleteButton = styled.button`
  padding: 12px 24px;
  background: #ff4444;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
  white-space: nowrap;

  &:hover {
    background: #dd3333;
  }

  ${media.mobile} {
    padding: 8px 16px;
    font-size: 13px;
  }
`;
