'use client'

import { Button } from '@/components/ui/button'
import { Plus, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Column<T> {
  key: keyof T | string
  header: string
  width?: string
  render?: (item: T, index: number, onChange: (key: keyof T, value: unknown) => void) => React.ReactNode
}

interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  onAdd: () => void
  onDelete: (index: number) => void
  onChange: (index: number, key: keyof T, value: unknown) => void
  addLabel?: string
  emptyMessage?: string
  className?: string
}

export function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  onAdd,
  onDelete,
  onChange,
  addLabel = 'Agregar',
  emptyMessage = 'No hay elementos. Haz clic en el botón para agregar.',
  className
}: DataTableProps<T>) {
  if (data.length === 0) {
    return (
      <div className={cn('rounded-lg border border-dashed border-border p-8 text-center', className)}>
        <p className="mb-4 text-sm text-muted-foreground">{emptyMessage}</p>
        <Button onClick={onAdd} size="sm" className="gap-2">
          <Plus className="h-4 w-4" />
          {addLabel}
        </Button>
      </div>
    )
  }

  return (
    <div className={cn('overflow-hidden rounded-lg border border-border', className)}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="w-10 px-3 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                #
              </th>
              {columns.map((col) => (
                <th
                  key={String(col.key)}
                  className="px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                  style={{ width: col.width }}
                >
                  {col.header}
                </th>
              ))}
              <th className="w-12 px-3 py-2.5"></th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr
                key={index}
                className="border-b border-border last:border-0 hover:bg-muted/30"
              >
                <td className="px-3 py-2 text-center text-xs font-medium text-muted-foreground">
                  {index + 1}
                </td>
                {columns.map((col) => (
                  <td key={String(col.key)} className="px-3 py-2">
                    {col.render
                      ? col.render(item, index, (key, value) => onChange(index, key, value))
                      : String(item[col.key as keyof T] ?? '')}
                  </td>
                ))}
                <td className="px-3 py-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-destructive hover:bg-destructive/10 hover:text-destructive"
                    onClick={() => onDelete(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="border-t border-border bg-muted/30 px-3 py-2">
        <Button onClick={onAdd} size="sm" variant="secondary" className="gap-2">
          <Plus className="h-4 w-4" />
          {addLabel}
        </Button>
      </div>
    </div>
  )
}
