import styled, { css } from 'styled-components';
import { media } from '../../styles/breakpoints';
import type { CardProps } from './Card';

const paddingStyles = {
  small: css`
    padding: 16px;

    ${media.mobile} {
      padding: 12px;
    }
  `,
  medium: css`
    padding: 24px;

    ${media.mobile} {
      padding: 16px;
    }
  `,
  large: css`
    padding: 48px;

    ${media.mobile} {
      padding: 32px;
    }
  `,
};

const shadowStyles = {
  none: css`
    box-shadow: none;
  `,
  small: css`
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  `,
  medium: css`
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  `,
  large: css`
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  `,
};

export const StyledCard = styled.div<{
  $padding: NonNullable<CardProps['padding']>;
  $shadow: NonNullable<CardProps['shadow']>;
}>`
  background: white;
  border-radius: 24px;
  overflow: hidden;

  ${(props) => paddingStyles[props.$padding]}
  ${(props) => shadowStyles[props.$shadow]}

  ${media.mobile} {
    border-radius: 16px;
  }
`;
