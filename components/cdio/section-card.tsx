'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface SectionCardProps {
  title: string
  description?: string
  icon?: React.ReactNode
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'highlight' | 'warning'
}

export function SectionCard({
  title,
  description,
  icon,
  children,
  className,
  variant = 'default'
}: SectionCardProps) {
  return (
    <Card
      className={cn(
        'border-border bg-card',
        variant === 'highlight' && 'border-primary/30 bg-primary/5',
        variant === 'warning' && 'border-chart-3/30 bg-chart-3/5',
        className
      )}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          {icon && (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              {icon}
            </div>
          )}
          <div className="flex-1">
            <CardTitle className="text-base font-semibold leading-tight md:text-lg">
              {title}
            </CardTitle>
            {description && (
              <CardDescription className="mt-1 text-sm leading-relaxed">
                {description}
              </CardDescription>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}
