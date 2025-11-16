import { InputHTMLAttributes, forwardRef, useState } from 'react';
import { cn } from '../../lib/utils';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  securityTooltip?: string;
  isMasked?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, securityTooltip, isMasked, type, ...props }, ref) => {
    const [showMasked, setShowMasked] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    
    const inputType = isMasked && !showMasked ? 'password' : type;
    
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-neutral-body mb-2">
            {label}
            {securityTooltip && (
              <span className="ml-2 text-xs text-neutral-text" title={securityTooltip}>
                🔒 Encrypted at rest
              </span>
            )}
          </label>
        )}
        
        <div className="relative">
          <input
            ref={ref}
            type={inputType}
            className={cn(
              'w-full px-4 py-2 text-base text-neutral-body',
              'bg-white border border-neutral-divider rounded',
              'placeholder:text-neutral-text',
              'transition-colors duration-fast',
              'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:border-transparent',
              'disabled:bg-neutral-bg disabled:cursor-not-allowed',
              error && 'border-danger focus:ring-danger',
              isFocused && 'ring-2 ring-primary ring-offset-2 border-transparent',
              className
            )}
            onFocus={(e) => {
              setIsFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              props.onBlur?.(e);
            }}
            {...props}
          />
          
          {isMasked && (
            <button
              type="button"
              onClick={() => setShowMasked(!showMasked)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-icon hover:text-neutral-body transition-colors"
            >
              {showMasked ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          )}
        </div>
        
        {error && (
          <div className="flex items-center gap-1 mt-1 text-sm text-danger">
            <AlertCircle size={14} />
            <span>{error}</span>
          </div>
        )}
        
        {helperText && !error && (
          <p className="mt-1 text-sm text-neutral-text">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;