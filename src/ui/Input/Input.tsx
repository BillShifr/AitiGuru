import { forwardRef, type InputHTMLAttributes } from 'react';
import { InputWrapper, StyledInput, InputIcon, InputError } from './Input.styles';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, fullWidth = true, ...props }, ref) => {
    return (
      <InputWrapper $fullWidth={fullWidth}>
        {label && <label>{label}</label>}
        <div style={{ position: 'relative' }}>
          {icon && <InputIcon>{icon}</InputIcon>}
          <StyledInput ref={ref} $hasIcon={!!icon} $hasError={!!error} {...props} />
        </div>
        {error && <InputError>{error}</InputError>}
      </InputWrapper>
    );
  }
);

Input.displayName = 'Input';
