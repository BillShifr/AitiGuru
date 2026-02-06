import { type HTMLAttributes } from 'react';
import { StyledCard } from './Card.styles';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: 'small' | 'medium' | 'large';
  shadow?: 'none' | 'small' | 'medium' | 'large';
}

export const Card: React.FC<CardProps> = ({
  children,
  padding = 'medium',
  shadow = 'small',
  ...props
}) => {
  return (
    <StyledCard $padding={padding} $shadow={shadow} {...props}>
      {children}
    </StyledCard>
  );
};
