import { create } from 'zustand'
import type { StackSelection } from '@/types'

interface AppStore {
  stack: StackSelection
  setHarness: (harness: StackSelection['harness']) => void
  setProvider: (provider: StackSelection['provider']) => void
  setModel: (model: string | null) => void
  setRuntime: (runtime: StackSelection['runtime']) => void
  setLocalModel: (model: StackSelection['localModel']) => void
  resetStack: () => void
}

const initialStack: StackSelection = {
  harness: null,
  provider: null,
  model: null,
  runtime: null,
  localModel: null,
}

export const useAppStore = create<AppStore>((set) => ({
  stack: initialStack,
  setHarness: (harness) => set((state) => ({ stack: { ...state.stack, harness } })),
  setProvider: (provider) => set((state) => ({ stack: { ...state.stack, provider } })),
  setModel: (model) => set((state) => ({ stack: { ...state.stack, model } })),
  setRuntime: (runtime) => set((state) => ({ stack: { ...state.stack, runtime } })),
  setLocalModel: (localModel) => set((state) => ({ stack: { ...state.stack, localModel } })),
  resetStack: () => set({ stack: initialStack }),
}))
