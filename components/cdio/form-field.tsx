'use client'

import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

interface FormFieldProps {
  label: string
  hint?: string
  value: string
  onChange: (value: string) => void
  multiline?: boolean
  rows?: number
  placeholder?: string
  className?: string
}

export function FormField({
  label,
  hint,
  value,
  onChange,
  multiline = false,
  rows = 3,
  placeholder,
  className
}: FormFieldProps) {
  const id = label.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className={cn('space-y-1.5', className)}>
      <Label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
        {hint && (
          <span className="ml-2 font-normal text-muted-foreground">
            {hint}
          </span>
        )}
      </Label>
      {multiline ? (
        <Textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          className="resize-y bg-input"
        />
      ) : (
        <Input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="bg-input"
        />
      )}
    </div>
  )
}
