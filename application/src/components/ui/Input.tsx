import { type InputHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/cn'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-sm font-medium text-text-secondary font-body">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            'h-9 rounded-input bg-surface-2 border border-border-default px-3 text-sm text-text-primary font-body',
            'placeholder:text-text-muted',
            'focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20',
            'transition-colors duration-fast',
            className
          )}
          {...props}
        />
      </div>
    )
  }
)

Input.displayName = 'Input'
