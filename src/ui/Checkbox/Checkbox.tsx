import { forwardRef, type InputHTMLAttributes } from 'react';
import { CheckboxWrapper, StyledCheckbox, CheckboxLabel } from './Checkbox.styles';

export interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, id, ...props }, ref) => {
    return (
      <CheckboxWrapper>
        <StyledCheckbox ref={ref} type="checkbox" id={id} {...props} />
        {label && <CheckboxLabel htmlFor={id}>{label}</CheckboxLabel>}
      </CheckboxWrapper>
    );
  }
);

Checkbox.displayName = 'Checkbox';
