import styled from 'styled-components';
import { media } from '../../../styles/breakpoints';

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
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
  border-radius: 16px;
  padding: 24px;
  width: 100%;
  max-width: 500px;
  max-height: 80vh;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;

  ${media.tablet} {
    padding: 20px;
    max-width: 450px;
  }

  ${media.mobile} {
    padding: 16px;
    max-width: 100%;
    max-height: 85vh;
  }
`;

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f5f5f5;

  ${media.mobile} {
    margin-bottom: 16px;
    padding-bottom: 12px;
  }
`;

export const ModalTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0;

  ${media.tablet} {
    font-size: 18px;
  }

  ${media.mobile} {
    font-size: 16px;
  }
`;

export const CloseButton = styled.button`
  background: #f5f5f5;
  border: none;
  font-size: 18px;
  color: #666;
  cursor: pointer;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  transition: background 0.2s;

  &:hover {
    background: #e8e8e8;
  }

  ${media.mobile} {
    width: 28px;
    height: 28px;
    font-size: 16px;
  }
`;

export const NotificationsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  overflow-y: auto;
  flex: 1;
  padding-right: 4px;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-track {
    background: #f5f5f5;
    border-radius: 2px;
  }

  &::-webkit-scrollbar-thumb {
    background: #ccc;
    border-radius: 2px;

    &:hover {
      background: #999;
    }
  }
`;

export const NotificationItem = styled.div<{ $type: 'success' | 'error' | 'info' }>`
  position: relative;
  padding: 12px 16px;
  border-radius: 8px;
  background: white;
  border: 1px solid #e5e5e5;
  border-left: 3px solid
    ${(props) => {
      switch (props.$type) {
        case 'success':
          return '#4ade80';
        case 'error':
          return '#ff4444';
        case 'info':
          return '#4a90e2';
        default:
          return '#999';
      }
    }};

  &:hover {
    background: #fafafa;
  }

  ${media.mobile} {
    padding: 10px 12px;
  }
`;

export const NotificationType = styled.span<{ $type: 'success' | 'error' | 'info' }>`
  display: inline-block;
  font-size: 11px;
  font-weight: 600;
  margin-bottom: 6px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: ${(props) => {
    switch (props.$type) {
      case 'success':
        return '#4ade80';
      case 'error':
        return '#ff4444';
      case 'info':
        return '#4a90e2';
      default:
        return '#999';
    }
  }};
`;

export const NotificationMessage = styled.div`
  font-size: 14px;
  color: #1a1a1a;
  margin-bottom: 6px;
  line-height: 1.5;
`;

export const NotificationTime = styled.div`
  font-size: 12px;
  color: #999;
`;

export const ClearButton = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  background: none;
  border: none;
  font-size: 18px;
  color: #999;
  cursor: pointer;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s;
  border-radius: 4px;

  &:hover {
    color: #333;
    background: #f5f5f5;
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: #999;
  font-size: 14px;
`;

export const ClearAllButton = styled.button`
  padding: 6px 12px;
  background: #f5f5f5;
  color: #666;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #e8e8e8;
  }

  ${media.mobile} {
    padding: 5px 10px;
    font-size: 12px;
  }
`;
