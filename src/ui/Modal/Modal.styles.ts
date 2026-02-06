import styled, { css } from 'styled-components';
import { media } from '../../styles/breakpoints';
import type { ModalProps } from './Modal';

const sizeStyles = {
  small: css`
    max-width: 400px;
  `,
  medium: css`
    max-width: 520px;
  `,
  large: css`
    max-width: 800px;
  `,
};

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

export const ModalContent = styled.div<{ $size: NonNullable<ModalProps['size']> }>`
  background: white;
  border-radius: 24px;
  padding: 48px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);

  ${(props) => sizeStyles[props.$size]}

  ${media.tablet} {
    padding: 40px;
  }

  ${media.mobile} {
    padding: 32px 24px;
    border-radius: 20px;
    max-height: 85vh;
    max-width: 100%;
  }
`;

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;

  ${media.mobile} {
    margin-bottom: 20px;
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
