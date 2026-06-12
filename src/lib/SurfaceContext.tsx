'use client'
import { createContext, useContext, useState, type ReactNode } from 'react'

export type Surface = 'admin' | 'learner'
const SurfaceContext = createContext<{ surface: Surface; setSurface: (s: Surface) => void } | null>(null)

export function SurfaceProvider({ children }: { children: ReactNode }) {
  const [surface, setSurface] = useState<Surface>('admin')
  return <SurfaceContext.Provider value={{ surface, setSurface }}>{children}</SurfaceContext.Provider>
}

export function useSurface() {
  const ctx = useContext(SurfaceContext)
  if (!ctx) throw new Error('useSurface must be used inside SurfaceProvider')
  return ctx
}
