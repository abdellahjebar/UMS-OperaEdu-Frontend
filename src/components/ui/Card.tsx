import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '../../lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, title, subtitle, icon, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'bg-white rounded border border-neutral-divider shadow-sm',
          className
        )}
        {...props}
      >
        {(title || subtitle || icon) && (
          <div className="px-6 py-4 border-b border-neutral-divider">
            <div className="flex items-center gap-3">
              {icon && <div className="text-neutral-icon">{icon}</div>}
              <div className="flex-1">
                {title && (
                  <h3 className="text-lg font-semibold text-neutral-body font-serif">
                    {title}
                  </h3>
                )}
                {subtitle && (
                  <p className="text-sm text-neutral-text mt-0.5">
                    {subtitle}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
        <div className="px-6 py-4">
          {children}
        </div>
      </div>
    );
  }
);

Card.displayName = 'Card';

export default Card;