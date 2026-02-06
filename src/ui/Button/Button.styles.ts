import styled, { css } from 'styled-components';
import { media } from '../../styles/breakpoints';
import type { ButtonProps } from './Button';

const variantStyles = {
  primary: css`
    background: #5b5fee;
    color: white;
    border: none;

    &:hover:not(:disabled) {
      background: #4a4ed9;
    }
  `,
  secondary: css`
    background: white;
    color: #5b5fee;
    border: 1px solid #e5e5e5;

    &:hover:not(:disabled) {
      background: #f9f9f9;
    }
  `,
  danger: css`
    background: #ff4444;
    color: white;
    border: none;

    &:hover:not(:disabled) {
      background: #dd3333;
    }
  `,
  ghost: css`
    background: transparent;
    color: #666;
    border: none;

    &:hover:not(:disabled) {
      background: #f5f5f5;
    }
  `,
};

const sizeStyles = {
  small: css`
    padding: 8px 16px;
    font-size: 13px;
    border-radius: 8px;

    ${media.mobile} {
      padding: 6px 12px;
      font-size: 12px;
    }
  `,
  medium: css`
    padding: 12px 24px;
    font-size: 14px;
    border-radius: 12px;

    ${media.mobile} {
      padding: 10px 20px;
      font-size: 13px;
    }
  `,
  large: css`
    padding: 16px 32px;
    font-size: 16px;
    border-radius: 12px;

    ${media.mobile} {
      padding: 14px 28px;
      font-size: 15px;
    }
  `,
};

export const StyledButton = styled.button<{
  $variant: NonNullable<ButtonProps['variant']>;
  $size: NonNullable<ButtonProps['size']>;
  $fullWidth: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
  width: ${(props) => (props.$fullWidth ? '100%' : 'auto')};

  ${(props) => variantStyles[props.$variant]}
  ${(props) => sizeStyles[props.$size]}

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const IconWrapper = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
`;
