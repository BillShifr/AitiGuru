import styled, { css } from 'styled-components';
import { media } from './breakpoints';
import { theme } from './theme';

export const cellPadding = css`
  padding: 16px 12px;

  ${media.tablet} {
    padding: 12px 8px;
  }

  ${media.mobile} {
    padding: 8px 6px;
  }
`;

export const checkboxCellPadding = css`
  padding: 16px 24px;

  ${media.tablet} {
    padding: 12px 16px;
  }

  ${media.mobile} {
    padding: 8px 12px;
  }
`;

export const actionsCellPadding = css`
  padding: 16px 24px;
  text-align: right;

  ${media.tablet} {
    padding: 12px 16px;
  }

  ${media.mobile} {
    padding: 8px 12px;
  }
`;

export const BaseCell = styled.td<{ width?: number }>`
  width: ${(props) => (props.width ? `${props.width}px` : 'auto')};
  ${cellPadding}
`;

export const buttonSizes = css`
  width: 32px;
  height: 32px;

  ${media.mobile} {
    width: 28px;
    height: 28px;
  }
`;

export const primaryButton = css`
  background: ${theme.colors.primary};
  color: ${theme.colors.white};
  border: none;
  cursor: pointer;
  transition: background 0.2s;

  &:hover:not(:disabled) {
    background: ${theme.colors.primaryHover};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const inputStyles = css<{ error?: boolean }>`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid ${(props) => (props.error ? theme.colors.error : theme.colors.border)};
  border-radius: ${theme.borderRadius.sm};
  font-size: ${theme.fontSize.base};
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: ${(props) => (props.error ? theme.colors.error : theme.colors.primary)};
  }

  &::placeholder {
    color: #bbb;
  }
`;
