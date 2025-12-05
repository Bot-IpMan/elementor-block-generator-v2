import { create } from "zustand"
import type { BlockConfiguration, DeviceType, TemplateType, HistoryEntry, PreviewSettings } from "./types"
import { getDefaultConfig } from "./templates"

interface AppState {
  currentTemplate: TemplateType
  configuration: BlockConfiguration
  history: HistoryEntry[]
  historyIndex: number
  previewSettings: PreviewSettings
  isDarkMode: boolean

  // Actions
  setTemplate: (template: TemplateType) => void
  updateConfig: (config: Partial<BlockConfiguration>) => void
  updateContentConfig: (config: Partial<BlockConfiguration["content"]>) => void
  updateStyleConfig: (config: Partial<BlockConfiguration["style"]>) => void
  updateListsConfig: (config: Partial<BlockConfiguration["lists"]>) => void
  updateBackgroundConfig: (config: Partial<BlockConfiguration["background"]>) => void
  updateSpacingConfig: (config: Partial<BlockConfiguration["spacing"]>) => void
  updateEffectsConfig: (config: Partial<BlockConfiguration["effects"]>) => void
  setPreviewDevice: (device: DeviceType) => void
  setDarkMode: (isDark: boolean) => void
  undo: () => void
  redo: () => void
}

const shallowEqual = (a: any, b: any) => {
  if (a === b) return true
  if (typeof a !== "object" || typeof b !== "object") return false
  const keys = Object.keys(a || {})
  return keys.length === Object.keys(b || {}).length && keys.every((k) => a[k] === b[k])
}

export const useAppStore = create<AppState>((set, get) => ({
  currentTemplate: "pricing-card",
  configuration: getDefaultConfig(),
  history: [],
  historyIndex: -1,
  previewSettings: {
    device: "desktop",
    zoom: 100,
    showGuides: false,
  },
  isDarkMode: false,

  setTemplate: (template: TemplateType) => {
    set((state) => {
      const newConfig = getDefaultConfig(template)
      return {
        currentTemplate: template,
        configuration: newConfig,
        history: [
          ...state.history.slice(0, state.historyIndex + 1),
          {
            id: Date.now().toString(),
            timestamp: Date.now(),
            config: newConfig,
            label: `Changed to ${template}`,
          },
        ],
        historyIndex: state.historyIndex + 1,
      }
    })
  },

  updateConfig: (config: Partial<BlockConfiguration>) => {
    set((state) => {
      const newConfig = { ...state.configuration, ...config }
      const newHistory = [
        ...state.history.slice(0, state.historyIndex + 1),
        {
          id: Date.now().toString(),
          timestamp: Date.now(),
          config: newConfig,
          label: "Modified",
        },
      ]
      return {
        configuration: newConfig,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      }
    })
  },

  updateContentConfig: (config: Partial<BlockConfiguration["content"]>) => {
    set((state) => {
      const newConfig = {
        ...state.configuration,
        content: { ...state.configuration.content, ...config },
      }
      const newHistory = [
        ...state.history.slice(0, state.historyIndex + 1),
        {
          id: Date.now().toString(),
          timestamp: Date.now(),
          config: newConfig,
          label: "Content updated",
        },
      ]
      return {
        configuration: newConfig,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      }
    })
  },

  updateStyleConfig: (config: Partial<BlockConfiguration["style"]>) => {
    set((state) => {
      const newConfig = {
        ...state.configuration,
        style: { ...state.configuration.style, ...config },
      }
      const newHistory = [
        ...state.history.slice(0, state.historyIndex + 1),
        {
          id: Date.now().toString(),
          timestamp: Date.now(),
          config: newConfig,
          label: "Style updated",
        },
      ]
      return {
        configuration: newConfig,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      }
    })
  },

  updateListsConfig: (config: Partial<BlockConfiguration["lists"]>) => {
    set((state) => {
      const newConfig = {
        ...state.configuration,
        lists: { ...state.configuration.lists, ...config },
      }
      const newHistory = [
        ...state.history.slice(0, state.historyIndex + 1),
        {
          id: Date.now().toString(),
          timestamp: Date.now(),
          config: newConfig,
          label: "Lists updated",
        },
      ]
      return {
        configuration: newConfig,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      }
    })
  },

  updateBackgroundConfig: (config: Partial<BlockConfiguration["background"]>) => {
    set((state) => {
      const newConfig = {
        ...state.configuration,
        background: { ...state.configuration.background, ...config },
      }
      const newHistory = [
        ...state.history.slice(0, state.historyIndex + 1),
        {
          id: Date.now().toString(),
          timestamp: Date.now(),
          config: newConfig,
          label: "Background updated",
        },
      ]
      return {
        configuration: newConfig,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      }
    })
  },

  updateSpacingConfig: (config: Partial<BlockConfiguration["spacing"]>) => {
    set((state) => {
      const newConfig = {
        ...state.configuration,
        spacing: { ...state.configuration.spacing, ...config },
      }
      const newHistory = [
        ...state.history.slice(0, state.historyIndex + 1),
        {
          id: Date.now().toString(),
          timestamp: Date.now(),
          config: newConfig,
          label: "Spacing updated",
        },
      ]
      return {
        configuration: newConfig,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      }
    })
  },

  updateEffectsConfig: (config: Partial<BlockConfiguration["effects"]>) => {
    set((state) => {
      const newConfig = {
        ...state.configuration,
        effects: { ...state.configuration.effects, ...config },
      }
      const newHistory = [
        ...state.history.slice(0, state.historyIndex + 1),
        {
          id: Date.now().toString(),
          timestamp: Date.now(),
          config: newConfig,
          label: "Effects updated",
        },
      ]
      return {
        configuration: newConfig,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      }
    })
  },

  setPreviewDevice: (device: DeviceType) => {
    set((state) => ({
      previewSettings: { ...state.previewSettings, device },
    }))
  },

  setDarkMode: (isDark: boolean) => {
    set({ isDarkMode: isDark })
  },

  undo: () => {
    set((state) => {
      if (state.historyIndex > 0) {
        const newIndex = state.historyIndex - 1
        return {
          configuration: state.history[newIndex].config,
          historyIndex: newIndex,
        }
      }
      return state
    })
  },

  redo: () => {
    set((state) => {
      if (state.historyIndex < state.history.length - 1) {
        const newIndex = state.historyIndex + 1
        return {
          configuration: state.history[newIndex].config,
          historyIndex: newIndex,
        }
      }
      return state
    })
  },
}))

export const useAppConfiguration = () =>
  useAppStore(
    (state) => state.configuration,
    (a, b) => shallowEqual(a, b),
  )

export const useAppCurrentTemplate = () => useAppStore((state) => state.currentTemplate)

export const useAppPreviewSettings = () =>
  useAppStore(
    (state) => state.previewSettings,
    (a, b) => shallowEqual(a, b),
  )

export const useAppActions = () => {
  const actions = useAppStore(
    (state) => ({
      setTemplate: state.setTemplate,
      updateConfig: state.updateConfig,
      updateContentConfig: state.updateContentConfig,
      updateStyleConfig: state.updateStyleConfig,
      updateListsConfig: state.updateListsConfig,
      updateBackgroundConfig: state.updateBackgroundConfig,
      updateSpacingConfig: state.updateSpacingConfig,
      updateEffectsConfig: state.updateEffectsConfig,
      setPreviewDevice: state.setPreviewDevice,
      setDarkMode: state.setDarkMode,
      undo: state.undo,
      redo: state.redo,
    }),
    (a, b) => shallowEqual(a, b),
  )

  return actions
}
