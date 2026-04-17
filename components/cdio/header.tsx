'use client'

import { useRef } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { 
  Save, 
  FolderOpen, 
  FileText, 
  Menu,
  FlaskConical
} from 'lucide-react'

interface HeaderProps {
  projectTitle: string
  onTitleChange: (title: string) => void
  onExport: () => void
  onImport: (file: File) => void
  onToggleSidebar: () => void
}

export function Header({
  projectTitle,
  onTitleChange,
  onExport,
  onImport,
  onToggleSidebar
}: HeaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onImport(file)
      e.target.value = ''
    }
  }

  return (
    <header className="sticky top-0 z-50 flex h-14 items-center gap-3 border-b border-border bg-card/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-card/80 md:h-16 md:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="shrink-0 lg:hidden"
        onClick={onToggleSidebar}
      >
        <Menu className="h-5 w-5" />
        <span className="sr-only">Toggle sidebar</span>
      </Button>

      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground md:h-9 md:w-9">
          <FlaskConical className="h-4 w-4 md:h-5 md:w-5" />
        </div>
        <span className="hidden text-lg font-bold tracking-tight md:inline-block">
          CDIO
        </span>
      </div>

      <div className="flex-1 px-2 md:px-4">
        <Input
          type="text"
          placeholder="Nombre del proyecto..."
          value={projectTitle}
          onChange={(e) => onTitleChange(e.target.value)}
          className="h-9 max-w-md border-muted bg-secondary/50 text-sm placeholder:text-muted-foreground focus:bg-secondary md:h-10"
        />
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="default"
          size="sm"
          onClick={onExport}
          className="hidden gap-2 sm:flex"
        >
          <Save className="h-4 w-4" />
          <span className="hidden md:inline">Guardar</span>
        </Button>
        
        <Button
          variant="secondary"
          size="sm"
          onClick={() => fileInputRef.current?.click()}
          className="hidden gap-2 sm:flex"
        >
          <FolderOpen className="h-4 w-4" />
          <span className="hidden md:inline">Cargar</span>
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={() => window.print()}
          className="hidden gap-2 md:flex"
        >
          <FileText className="h-4 w-4" />
          <span className="hidden lg:inline">PDF</span>
        </Button>

        {/* Mobile buttons */}
        <Button
          variant="default"
          size="icon"
          onClick={onExport}
          className="sm:hidden"
        >
          <Save className="h-4 w-4" />
        </Button>
        
        <Button
          variant="secondary"
          size="icon"
          onClick={() => fileInputRef.current?.click()}
          className="sm:hidden"
        >
          <FolderOpen className="h-4 w-4" />
        </Button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileSelect}
        className="hidden"
      />
    </header>
  )
}
