import { useSyncExternalStore } from 'react'

type OfflineState = 'checking' | 'ready' | 'desktop' | 'unavailable' | 'development'
const desktop = import.meta.env.MODE === 'desktop'
let state: OfflineState = import.meta.env.DEV ? 'development' : desktop ? 'desktop' : 'checking'
const listeners = new Set<() => void>()

function publish(next: OfflineState) {
  state = next
  listeners.forEach(listener => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export const useOffline = () => useSyncExternalStore(subscribe, () => state)

export function startOffline() {
  if (import.meta.env.DEV || desktop) return
  if (!('serviceWorker' in navigator) || !('caches' in window)) {
    publish('unavailable')
    return
  }
  async function inspectCache() {
    try {
      const keys = await caches.keys()
      if (navigator.serviceWorker.controller && keys.some(key => key.startsWith('mathphys-lab-precache'))) {
        publish('ready')
      }
    } catch {
      publish('unavailable')
    }
  }
  navigator.serviceWorker.addEventListener('controllerchange', () => { void inspectCache() })
  void navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js')
    .then(inspectCache)
    .catch(() => publish('unavailable'))
}
