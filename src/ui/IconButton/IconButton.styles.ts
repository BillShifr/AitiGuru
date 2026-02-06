import styled, { css } from 'styled-components';
import { media } from '../../styles/breakpoints';
import type { IconButtonProps } from './IconButton';

const sizeStyles = {
  small: css`
    width: 32px;
    height: 32px;

    img {
      width: 20px;
      height: 20px;
    }
  `,
  medium: css`
    width: 40px;
    height: 40px;

    img {
      width: 24px;
      height: 24px;
    }
  `,
  large: css`
    width: 48px;
    height: 48px;

    img {
      width: 36px;
      height: 36px;
    }
  `,
};

const variantStyles = {
  default: css`
    background: #f5f5f5;
    border: 1px solid #e5e5e5;

    &:hover:not(:disabled) {
      background: #e8e8e8;
    }
  `,
  ghost: css`
    background: transparent;
    border: none;

    &:hover:not(:disabled) {
      background: #f5f5f5;
    }
  `,
};

export const StyledIconButton = styled.button<{
  $size: NonNullable<IconButtonProps['size']>;
  $variant: NonNullable<IconButtonProps['variant']>;
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
  padding: 0;
  flex-shrink: 0;

  ${(props) => sizeStyles[props.$size]}
  ${(props) => variantStyles[props.$variant]}

  img {
    display: block;
    object-fit: contain;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  ${media.mobile} {
    border-radius: 8px;
  }
`;
