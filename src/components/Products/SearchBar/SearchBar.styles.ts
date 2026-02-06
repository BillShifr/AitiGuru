import styled from 'styled-components';
import { media } from '../../../styles/breakpoints';

export const SearchContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 100%;
  min-width: 300px;

  ${media.tablet} {
    min-width: 250px;
  }

  ${media.mobile} {
    min-width: 100%;
  }
`;

export const SearchIcon = styled.div`
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  pointer-events: none;

  img {
    width: 20px;
    height: 20px;
    opacity: 0.5;
  }

  ${media.mobile} {
    left: 12px;

    img {
      width: 18px;
      height: 18px;
    }
  }
`;

export const SearchInput = styled.input`
  width: 100%;
  padding: 12px 16px 12px 48px;
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  font-size: 14px;
  background: #f5f5f5;
  outline: none;
  transition: all 0.2s;

  &:focus {
    border-color: #5b5fee;
    background: white;
  }

  &::placeholder {
    color: #999;
  }

  ${media.tablet} {
    padding: 10px 14px 10px 44px;
  }

  ${media.mobile} {
    padding: 10px 12px 10px 40px;
    font-size: 13px;
    border-radius: 10px;
  }
`;
