import styled from 'styled-components';
import { media } from '../../../../styles/breakpoints';

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;

  ${media.mobile} {
    padding: 16px;
  }
`;

export const ModalContent = styled.div`
  background: white;
  border-radius: 24px;
  padding: 32px;
  width: 100%;
  max-width: 520px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);

  ${media.tablet} {
    padding: 28px;
    max-width: 460px;
  }

  ${media.mobile} {
    padding: 24px;
    border-radius: 20px;
    max-width: 100%;
  }
`;

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;

  ${media.mobile} {
    margin-bottom: 16px;
  }
`;

export const ModalTitle = styled.h2`
  font-size: 24px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0;

  ${media.tablet} {
    font-size: 22px;
  }

  ${media.mobile} {
    font-size: 20px;
  }
`;

export const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 28px;
  color: #999;
  cursor: pointer;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s;

  &:hover {
    color: #333;
  }

  ${media.mobile} {
    font-size: 24px;
    width: 28px;
    height: 28px;
  }
`;

export const FilterForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;

  ${media.mobile} {
    gap: 16px;
  }
`;

export const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const FilterLabel = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: #333;
`;

export const FilterInput = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e5e5e5;
  border-radius: 12px;
  font-size: 16px;
  font-family: inherit;
  color: #1a1a1a;
  background: white;
  transition: all 0.2s;
  outline: none;
  appearance: none;

  &:focus {
    border-color: #4a90e2;
  }

  &::placeholder {
    color: #999;
  }

  ${media.mobile} {
    padding: 10px 14px;
    font-size: 15px;
    border-radius: 10px;
  }
`;

export const FilterSelect = styled.select`
  width: 100%;
  padding: 12px 40px 12px 16px;
  border: 2px solid #e5e5e5;
  border-radius: 12px;
  font-size: 16px;
  font-family: inherit;
  font-weight: 400;
  color: #1a1a1a;
  background: white;
  background-image: url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 16px center;
  cursor: pointer;
  transition: all 0.2s;
  outline: none;
  appearance: none;

  &:focus {
    border-color: #4a90e2;
    background-image: url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%234a90e2' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  }

  &:hover {
    border-color: #d0d0d0;
  }

  option {
    padding: 12px 16px;
    font-size: 16px;
    font-family: inherit;
    color: #1a1a1a;
    background: white;
  }

  option:checked {
    background: #f0f7ff;
    color: #4a90e2;
    font-weight: 500;
  }

  ${media.mobile} {
    padding: 10px 36px 10px 14px;
    font-size: 15px;
    border-radius: 10px;
    background-position: right 12px center;
  }
`;

export const PriceRangeContainer = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

export const PriceSeparator = styled.span`
  color: #999;
  font-size: 16px;
  flex-shrink: 0;
`;

export const FilterActions = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 8px;

  ${media.mobile} {
    flex-direction: column-reverse;
  }
`;

export const FilterButton = styled.button`
  flex: 1;
  padding: 14px;
  background: #4a90e2;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #357abd;
  }

  ${media.mobile} {
    padding: 12px;
    font-size: 15px;
    border-radius: 10px;
  }
`;

export const ResetButton = styled.button`
  flex: 1;
  padding: 14px;
  background: #f5f5f5;
  color: #666;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #e8e8e8;
  }

  ${media.mobile} {
    padding: 12px;
    font-size: 15px;
    border-radius: 10px;
  }
`;
