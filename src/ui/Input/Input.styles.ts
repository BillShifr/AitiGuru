import styled from 'styled-components';
import { media } from '../../styles/breakpoints';

export const InputWrapper = styled.div<{ $fullWidth: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: ${(props) => (props.$fullWidth ? '100%' : 'auto')};

  label {
    font-size: 14px;
    font-weight: 600;
    color: #333;

    ${media.mobile} {
      font-size: 13px;
    }
  }
`;

export const StyledInput = styled.input<{ $hasIcon: boolean; $hasError: boolean }>`
  width: 100%;
  padding: ${(props) => (props.$hasIcon ? '14px 16px 14px 48px' : '14px 16px')};
  border: 2px solid ${(props) => (props.$hasError ? '#ff4444' : '#e5e5e5')};
  border-radius: 12px;
  font-size: 16px;
  transition: all 0.2s;
  outline: none;

  &:focus {
    border-color: ${(props) => (props.$hasError ? '#ff4444' : '#5b5fee')};
  }

  &::placeholder {
    color: #999;
  }

  &:disabled {
    background: #f5f5f5;
    cursor: not-allowed;
  }

  ${media.mobile} {
    padding: ${(props) => (props.$hasIcon ? '12px 14px 12px 42px' : '12px 14px')};
    font-size: 15px;
    border-radius: 10px;
  }
`;

export const InputIcon = styled.div`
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

export const InputError = styled.span`
  font-size: 13px;
  color: #ff4444;

  ${media.mobile} {
    font-size: 12px;
  }
`;
