import styled from 'styled-components';
import { media } from '../../styles/breakpoints';

export const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f9f9f9;
  padding: 20px;

  ${media.mobile} {
    padding: 16px;
  }
`;

export const LoginCard = styled.div`
  background: white;
  border-radius: 24px;
  padding: 48px;
  width: 100%;
  max-width: 480px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);

  ${media.tablet} {
    padding: 40px;
    max-width: 420px;
  }

  ${media.mobile} {
    padding: 32px 24px;
    border-radius: 20px;
    max-width: 100%;
  }
`;

export const LogoContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 32px;

  img {
    height: 48px;
  }

  ${media.tablet} {
    margin-bottom: 28px;

    img {
      height: 44px;
    }
  }

  ${media.mobile} {
    margin-bottom: 24px;

    img {
      height: 40px;
    }
  }
`;

export const Title = styled.h1`
  font-size: 28px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 8px 0;
  text-align: center;

  ${media.tablet} {
    font-size: 26px;
  }

  ${media.mobile} {
    font-size: 24px;
  }
`;

export const Subtitle = styled.p`
  font-size: 16px;
  color: #666;
  margin: 0 0 32px 0;
  text-align: center;

  ${media.tablet} {
    font-size: 15px;
    margin-bottom: 28px;
  }

  ${media.mobile} {
    font-size: 14px;
    margin-bottom: 24px;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${media.mobile} {
    gap: 14px;
  }
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: #333;

  ${media.mobile} {
    font-size: 13px;
  }
`;

export const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

export const InputIcon = styled.div`
  position: absolute;
  left: 16px;
  display: flex;
  align-items: center;
  pointer-events: none;
  z-index: 1;

  img {
    width: 20px;
    height: 20px;
    opacity: 0.6;
  }

  ${media.mobile} {
    left: 12px;

    img {
      width: 18px;
      height: 18px;
    }
  }
`;

export const Input = styled.input<{ $hasIcon?: boolean }>`
  width: 100%;
  padding: ${(props) => (props.$hasIcon ? '14px 12px 14px 48px' : '14px 12px')};
  border: 2px solid #e5e5e5;
  border-radius: 12px;
  font-size: 16px;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: #4a90e2;
  }

  &::placeholder {
    color: #999;
  }

  ${media.mobile} {
    padding: ${(props) => (props.$hasIcon ? '12px 10px 12px 42px' : '12px 10px')};
    font-size: 15px;
    border-radius: 10px;
  }
`;

export const PasswordToggle = styled.button`
  position: absolute;
  right: 16px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;

  img {
    width: 20px;
    height: 20px;
    opacity: 0.5;
    transition: opacity 0.2s;
  }

  &:hover img {
    opacity: 0.8;
  }

  ${media.mobile} {
    right: 12px;

    img {
      width: 18px;
      height: 18px;
    }
  }
`;

export const RememberMeContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const Checkbox = styled.input`
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #4a90e2;

  ${media.mobile} {
    width: 16px;
    height: 16px;
  }
`;

export const CheckboxLabel = styled.label`
  font-size: 14px;
  color: #666;
  cursor: pointer;

  ${media.mobile} {
    font-size: 13px;
  }
`;

export const ErrorMessage = styled.div`
  padding: 12px 16px;
  background: #fee;
  border: 1px solid #fcc;
  border-radius: 8px;
  color: #c33;
  font-size: 14px;

  ${media.mobile} {
    padding: 10px 14px;
    font-size: 13px;
  }
`;

export const SubmitButton = styled.button`
  padding: 16px;
  background: #4a90e2;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover:not(:disabled) {
    background: #357abd;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  ${media.mobile} {
    padding: 14px;
    font-size: 15px;
    border-radius: 10px;
  }
`;

export const Separator = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 8px 0;
`;

export const SeparatorLine = styled.div`
  flex: 1;
  height: 1px;
  background: #e5e5e5;
`;

export const SeparatorText = styled.span`
  font-size: 14px;
  color: #999;
  white-space: nowrap;
`;

export const RegisterLink = styled.button`
  background: none;
  border: none;
  color: #4a90e2;
  font-size: 14px;
  cursor: pointer;
  text-align: center;
  margin-top: 0;
  text-decoration: none;

  &:hover {
    color: #357abd;
  }

  ${media.mobile} {
    font-size: 13px;
  }
`;

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: #f9f9f9;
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
