import styled from 'styled-components';
import { media } from '../../styles/breakpoints';

export const CheckboxWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const StyledCheckbox = styled.input`
  width: 18px;
  height: 18px;
  cursor: pointer;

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
