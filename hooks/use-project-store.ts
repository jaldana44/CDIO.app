'use client'

import { useCallback, useEffect, useState } from 'react'
import { ProjectData, INITIAL_PROJECT_DATA } from '@/lib/types'

const STORAGE_KEY = 'cdio-project-data'

export function useProjectStore() {
  const [data, setData] = useState<ProjectData>(INITIAL_PROJECT_DATA)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setData({ ...INITIAL_PROJECT_DATA, ...parsed })
      } catch (e) {
        console.error('Error loading project data:', e)
      }
    }
    setIsLoaded(true)
  }, [])

  // Save to localStorage on change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    }
  }, [data, isLoaded])

  const updateData = useCallback((updater: (prev: ProjectData) => ProjectData) => {
    setData(updater)
  }, [])

  const updateField = useCallback((
    phase: keyof ProjectData,
    path: string,
    value: unknown
  ) => {
    setData(prev => {
      const newData = JSON.parse(JSON.stringify(prev)) as ProjectData
      const pathParts = path.split('.')
      
      // Handle direct property on phase (e.g., project.title)
      if (pathParts.length === 1) {
        (newData[phase] as Record<string, unknown>)[path] = value
        return newData
      }
      
      let current = newData[phase] as Record<string, unknown>
      
      for (let i = 0; i < pathParts.length - 1; i++) {
        const key = pathParts[i]
        if (!(key in current) || current[key] === null || current[key] === undefined) {
          current[key] = {}
        }
        current = current[key] as Record<string, unknown>
      }
      
      current[pathParts[pathParts.length - 1]] = value
      return newData
    })
  }, [])

  const exportJSON = useCallback(() => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${data.project.title || 'proyecto-cdio'}.json`.replace(/\s+/g, '_')
    a.click()
    URL.revokeObjectURL(url)
  }, [data])

  const importJSON = useCallback((file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target?.result as string)
        setData({ ...INITIAL_PROJECT_DATA, ...parsed })
      } catch (err) {
        console.error('Error importing JSON:', err)
        alert('Error al cargar el archivo')
      }
    }
    reader.readAsText(file)
  }, [])

  const resetProject = useCallback(() => {
    if (confirm('¿Estás seguro de reiniciar el proyecto? Se perderán todos los datos.')) {
      setData(INITIAL_PROJECT_DATA)
    }
  }, [])

  return {
    data,
    isLoaded,
    updateData,
    updateField,
    exportJSON,
    importJSON,
    resetProject
  }
}
