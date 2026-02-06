import { type ButtonHTMLAttributes } from 'react';
import { StyledIconButton } from './IconButton.styles';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'small' | 'medium' | 'large';
  variant?: 'default' | 'ghost';
}

export const IconButton: React.FC<IconButtonProps> = ({
  children,
  size = 'medium',
  variant = 'default',
  ...props
}) => {
  return (
    <StyledIconButton $size={size} $variant={variant} {...props}>
      {children}
    </StyledIconButton>
  );
};
