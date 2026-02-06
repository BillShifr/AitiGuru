import styled from 'styled-components';
import { media } from '../../../styles/breakpoints';

export const LanguageSwitcherButton = styled.button`
  width: 48px;
  height: 48px;
  border: 1px solid #e5e5e5;
  background: white;
  border-radius: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
  font-size: 14px;
  font-weight: 600;
  color: #333;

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
    font-size: 13px;
  }
`;
